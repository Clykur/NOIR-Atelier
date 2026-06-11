import {
  idbGetLatestOrder,
  idbGetOrder,
  idbPutOrder,
} from "@/lib/idb";

const ORDER_STORAGE_KEY = "noir-atelier:last-order:v1";

export interface StoredOrder {
  orderId: string;
  placedAt: string;
  email: string;
  total: number;
  itemCount: number;
}

function isStoredOrder(value: unknown): value is StoredOrder {
  if (!value || typeof value !== "object") return false;
  const o = value as StoredOrder;
  return (
    typeof o.orderId === "string" &&
    typeof o.placedAt === "string" &&
    typeof o.email === "string" &&
    typeof o.total === "number" &&
    typeof o.itemCount === "number"
  );
}

function readLocalOrder(): StoredOrder | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(ORDER_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as unknown;
    return isStoredOrder(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function writeLocalOrder(order: StoredOrder) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(order));
  } catch {
    /* ignore */
  }
}

/** Persist last order to localStorage (sync) and IndexedDB (history). */
export function saveOrderSession(order: StoredOrder) {
  writeLocalOrder(order);
  void idbPutOrder(order);
}

/** Sync read — use {@link loadOrderSession} when IDB may be ahead of localStorage. */
export function readOrderSession(): StoredOrder | null {
  return readLocalOrder();
}

export async function loadOrderSession(): Promise<StoredOrder | null> {
  const local = readLocalOrder();
  const latest = await idbGetLatestOrder<StoredOrder>();

  if (!local && latest) {
    writeLocalOrder(latest);
    return latest;
  }

  if (local && latest) {
    const localTime = Date.parse(local.placedAt);
    const idbTime = Date.parse(latest.placedAt);
    if (idbTime > localTime) {
      writeLocalOrder(latest);
      return latest;
    }
  }

  return local ?? latest ?? null;
}

export async function loadOrderById(orderId: string): Promise<StoredOrder | null> {
  const local = readLocalOrder();
  if (local?.orderId === orderId) return local;
  const fromIdb = await idbGetOrder<StoredOrder>(orderId);
  if (fromIdb) {
    writeLocalOrder(fromIdb);
    return fromIdb;
  }
  return null;
}

export function clearOrderSession() {
  if (typeof window !== "undefined") {
    try {
      localStorage.removeItem(ORDER_STORAGE_KEY);
    } catch {
      /* ignore */
    }
  }
}
