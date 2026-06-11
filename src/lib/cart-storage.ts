import type { CartItem } from "@/components/layout/CartContext";
import { idbClearCart, idbGetCart, idbPutCart } from "@/lib/idb";

const CART_STORAGE_KEY = "noir-atelier:cart:v1";
const CART_UPDATED_KEY = "noir-atelier:cart:updatedAt";

type CartSnapshot = {
  items: CartItem[];
  updatedAt: number;
};

function isValidCartItem(value: unknown): value is CartItem {
  if (!value || typeof value !== "object") return false;
  const item = value as CartItem;
  return (
    typeof item.id === "string" &&
    typeof item.name === "string" &&
    typeof item.price === "number" &&
    typeof item.image === "string" &&
    typeof item.size === "string" &&
    typeof item.quantity === "number" &&
    item.quantity > 0
  );
}

function parseCartItems(raw: unknown): CartItem[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter(isValidCartItem);
}

function readLocalCartSnapshot(): CartSnapshot | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return null;
    const updatedAt = Number(localStorage.getItem(CART_UPDATED_KEY) ?? 0);
    return {
      items: parseCartItems(JSON.parse(raw)),
      updatedAt: Number.isFinite(updatedAt) ? updatedAt : 0,
    };
  } catch {
    return null;
  }
}

function writeLocalCartSnapshot(items: CartItem[], updatedAt: number) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    localStorage.setItem(CART_UPDATED_KEY, String(updatedAt));
  } catch {
    /* quota / private mode */
  }
}

/** Sync read for first paint — may be superseded by {@link loadCart}. */
export function readCartFromStorage(): CartItem[] {
  return readLocalCartSnapshot()?.items ?? [];
}

/** Loads cart from localStorage and IndexedDB, preferring the newest snapshot. */
export async function loadCart(): Promise<CartItem[]> {
  const local = readLocalCartSnapshot();
  const idbRecord = await idbGetCart();

  const idbItems = idbRecord ? parseCartItems(idbRecord.items) : [];
  const idbUpdatedAt = idbRecord?.updatedAt ?? 0;
  const localUpdatedAt = local?.updatedAt ?? 0;

  if (idbUpdatedAt > localUpdatedAt) {
    writeLocalCartSnapshot(idbItems, idbUpdatedAt);
    return idbItems;
  }

  if (local && localUpdatedAt >= idbUpdatedAt) {
    void idbPutCart(local.items, local.updatedAt);
    return local.items;
  }

  return local?.items ?? idbItems;
}

export function writeCartToStorage(items: CartItem[]) {
  const updatedAt = Date.now();
  writeLocalCartSnapshot(items, updatedAt);
  void idbPutCart(items, updatedAt);
}

export function clearCartStorage() {
  if (typeof window !== "undefined") {
    try {
      localStorage.removeItem(CART_STORAGE_KEY);
      localStorage.removeItem(CART_UPDATED_KEY);
    } catch {
      /* ignore */
    }
  }
  void idbClearCart();
}
