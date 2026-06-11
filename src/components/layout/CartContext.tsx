import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { toast, CART_TOAST_DURATION } from "@/hooks/use-toast";
import {
  clearCartStorage,
  loadCart,
  readCartFromStorage,
  writeCartToStorage,
} from "@/lib/cart-storage";
import { lineKey } from "@/lib/checkout";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  size: string;
  quantity: number;
}

type CartLineInput = Omit<CartItem, "quantity">;

export type AddToCartOptions = {
  /** Open the cart drawer after adding (default: false). */
  openDrawer?: boolean;
};

interface CartContextType {
  items: CartItem[];
  isHydrated: boolean;
  isDrawerOpen: boolean;
  setIsDrawerOpen: (isOpen: boolean) => void;
  highlightedLineKey: string | null;
  addItem: (item: CartLineInput, options?: AddToCartOptions) => Promise<void>;
  removeItem: (id: string, size: string) => Promise<void>;
  updateQuantity: (id: string, size: string, quantity: number) => Promise<void>;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;
  isAdding: (id: string, size?: string) => boolean;
  isPendingLine: (id: string, size: string) => boolean;
  isCheckoutNavigating: boolean;
  beginCheckoutNavigation: () => Promise<void>;
  getProductQuantity: (productId: string) => number;
  getCartLine: (productId: string, size: string) => CartItem | undefined;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const ADD_DELAY_MS = 380;
const LINE_DELAY_MS = 220;

function runWithMinDelay<T>(work: () => T, ms: number, signal: AbortSignal) {
  return Promise.all([
    Promise.resolve(work()),
    new Promise<void>((resolve, reject) => {
      const timer = window.setTimeout(resolve, ms);
      signal.addEventListener(
        "abort",
        () => {
          window.clearTimeout(timer);
          reject(new DOMException("Aborted", "AbortError"));
        },
        { once: true },
      );
    }),
  ]).then(([result]) => result);
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => readCartFromStorage());
  const [isHydrated, setIsHydrated] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [highlightedLineKey, setHighlightedLineKey] = useState<string | null>(
    null,
  );
  const [pendingLines, setPendingLines] = useState<Set<string>>(new Set());
  const [addingKeys, setAddingKeys] = useState<Set<string>>(new Set());
  const [isCheckoutNavigating, setIsCheckoutNavigating] = useState(false);

  const pendingLinesRef = useRef<Set<string>>(new Set());
  const addingKeysRef = useRef<Set<string>>(new Set());

  const highlightTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    let cancelled = false;

    void loadCart().then((loaded) => {
      if (cancelled || !mounted.current) return;
      setItems(loaded);
      setIsHydrated(true);
    });

    return () => {
      cancelled = true;
      mounted.current = false;
      if (highlightTimer.current) clearTimeout(highlightTimer.current);
    };
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    writeCartToStorage(items);
  }, [items, isHydrated]);

  const flashHighlight = useCallback((key: string) => {
    if (highlightTimer.current) clearTimeout(highlightTimer.current);
    setHighlightedLineKey(key);
    highlightTimer.current = setTimeout(() => {
      if (mounted.current) setHighlightedLineKey(null);
    }, 2400);
  }, []);

  const syncPendingLines = useCallback(() => {
    setPendingLines(new Set(pendingLinesRef.current));
  }, []);

  const syncAddingKeys = useCallback(() => {
    setAddingKeys(new Set(addingKeysRef.current));
  }, []);

  const addItem = useCallback(
    async (newItem: CartLineInput, options?: AddToCartOptions) => {
      const addKey = `add:${lineKey(newItem.id, newItem.size)}`;
      if (addingKeysRef.current.has(addKey)) return;

      addingKeysRef.current.add(addKey);
      syncAddingKeys();

      const controller = new AbortController();
      let nextQuantity = 1;

      try {
        await runWithMinDelay(
          () => {
            setItems((prev) => {
              const existing = prev.find(
                (item) =>
                  item.id === newItem.id && item.size === newItem.size,
              );
              if (existing) {
                nextQuantity = existing.quantity + 1;
                return prev.map((item) =>
                  item.id === newItem.id && item.size === newItem.size
                    ? { ...item, quantity: item.quantity + 1 }
                    : item,
                );
              }
              return [...prev, { ...newItem, quantity: 1 }];
            });
          },
          ADD_DELAY_MS,
          controller.signal,
        );

        if (!mounted.current) return;

        const key = lineKey(newItem.id, newItem.size);
        toast({
          variant: "primary",
          duration: CART_TOAST_DURATION,
          title: "Added to your cart",
          description: `${newItem.name} · Size ${newItem.size} · Qty ${nextQuantity}`,
        });
        flashHighlight(key);
        if (options?.openDrawer) {
          setIsDrawerOpen(true);
        }
      } finally {
        addingKeysRef.current.delete(addKey);
        if (mounted.current) syncAddingKeys();
      }
    },
    [flashHighlight, syncAddingKeys],
  );

  const withLinePending = useCallback(
    async (id: string, size: string, fn: () => void) => {
      const key = lineKey(id, size);
      if (pendingLinesRef.current.has(key)) return;

      pendingLinesRef.current.add(key);
      syncPendingLines();

      const controller = new AbortController();
      try {
        await runWithMinDelay(fn, LINE_DELAY_MS, controller.signal);
      } finally {
        pendingLinesRef.current.delete(key);
        if (mounted.current) syncPendingLines();
      }
    },
    [syncPendingLines],
  );

  const removeItem = useCallback(
    async (id: string, size: string) => {
      await withLinePending(id, size, () => {
        setItems((prev) =>
          prev.filter((item) => !(item.id === id && item.size === size)),
        );
      });
    },
    [withLinePending],
  );

  const updateQuantity = useCallback(
    async (id: string, size: string, quantity: number) => {
      if (quantity <= 0) {
        await removeItem(id, size);
        return;
      }
      await withLinePending(id, size, () => {
        setItems((prev) =>
          prev.map((item) =>
            item.id === id && item.size === size
              ? { ...item, quantity }
              : item,
          ),
        );
      });
    },
    [removeItem, withLinePending],
  );

  const clearCart = useCallback(() => {
    setItems([]);
    clearCartStorage();
  }, []);

  const beginCheckoutNavigation = useCallback(async () => {
    if (items.length === 0 || isCheckoutNavigating) return;
    setIsCheckoutNavigating(true);
    try {
      await new Promise((r) => setTimeout(r, 280));
      if (mounted.current) setIsDrawerOpen(false);
    } finally {
      if (mounted.current) setIsCheckoutNavigating(false);
    }
  }, [isCheckoutNavigating, items.length]);

  const cartTotal = useMemo(
    () => items.reduce((total, item) => total + item.price * item.quantity, 0),
    [items],
  );
  const cartCount = useMemo(
    () => items.reduce((count, item) => count + item.quantity, 0),
    [items],
  );

  const isAdding = useCallback(
    (id: string, size?: string) => {
      if (size) {
        return addingKeysRef.current.has(`add:${lineKey(id, size)}`);
      }
      return [...addingKeysRef.current].some((key) =>
        key.startsWith(`add:${id}:`),
      );
    },
    [addingKeys],
  );

  const isPendingLine = useCallback(
    (id: string, size: string) => pendingLines.has(lineKey(id, size)),
    [pendingLines],
  );

  const getProductQuantity = useCallback(
    (productId: string) =>
      items
        .filter((item) => item.id === productId)
        .reduce((sum, item) => sum + item.quantity, 0),
    [items],
  );

  const getCartLine = useCallback(
    (productId: string, size: string) =>
      items.find((item) => item.id === productId && item.size === size),
    [items],
  );

  const value = useMemo<CartContextType>(
    () => ({
      items,
      isHydrated,
      isDrawerOpen,
      setIsDrawerOpen,
      highlightedLineKey,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      cartTotal,
      cartCount,
      isAdding,
      isPendingLine,
      isCheckoutNavigating,
      beginCheckoutNavigation,
      getProductQuantity,
      getCartLine,
    }),
    [
      items,
      isHydrated,
      isDrawerOpen,
      highlightedLineKey,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      cartTotal,
      cartCount,
      isAdding,
      isPendingLine,
      isCheckoutNavigating,
      beginCheckoutNavigation,
      getProductQuantity,
      getCartLine,
    ],
  );

  return (
    <CartContext.Provider value={value}>{children}</CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
