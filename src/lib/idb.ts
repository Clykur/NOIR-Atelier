const DB_NAME = "noir-atelier";
const DB_VERSION = 1;

const STORES = {
  cart: "cart",
  orders: "orders",
} as const;

let dbPromise: Promise<IDBDatabase> | null = null;

function openDb(): Promise<IDBDatabase> {
  if (typeof indexedDB === "undefined") {
    return Promise.reject(new Error("IndexedDB unavailable"));
  }
  if (!dbPromise) {
    dbPromise = new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.onerror = () => reject(request.error ?? new Error("IDB open failed"));
      request.onsuccess = () => resolve(request.result);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORES.cart)) {
          db.createObjectStore(STORES.cart, { keyPath: "id" });
        }
        if (!db.objectStoreNames.contains(STORES.orders)) {
          const orders = db.createObjectStore(STORES.orders, {
            keyPath: "orderId",
          });
          orders.createIndex("placedAt", "placedAt", { unique: false });
        }
      };
    });
  }
  return dbPromise;
}

function runTransaction<T>(
  storeName: string,
  mode: IDBTransactionMode,
  fn: (store: IDBObjectStore) => IDBRequest<T>,
): Promise<T> {
  return openDb().then(
    (db) =>
      new Promise<T>((resolve, reject) => {
        const tx = db.transaction(storeName, mode);
        const store = tx.objectStore(storeName);
        const request = fn(store);
        request.onerror = () => reject(request.error ?? new Error("IDB request failed"));
        request.onsuccess = () => resolve(request.result as T);
        tx.onabort = () => reject(tx.error ?? new Error("IDB transaction aborted"));
      }),
  );
}

export type IdbCartRecord = {
  id: "current";
  items: unknown;
  updatedAt: number;
};

export async function idbGetCart(): Promise<IdbCartRecord | undefined> {
  try {
    return await runTransaction<IdbCartRecord | undefined>(
      STORES.cart,
      "readonly",
      (store) => store.get("current"),
    );
  } catch {
    return undefined;
  }
}

export async function idbPutCart(items: unknown, updatedAt: number) {
  try {
    await runTransaction<IDBValidKey>(
      STORES.cart,
      "readwrite",
      (store) =>
        store.put({
          id: "current",
          items,
          updatedAt,
        } satisfies IdbCartRecord),
    );
  } catch {
    /* IDB optional fallback — localStorage remains source if this fails */
  }
}

export async function idbClearCart() {
  try {
    await runTransaction<undefined>(STORES.cart, "readwrite", (store) =>
      store.delete("current"),
    );
  } catch {
    /* ignore */
  }
}

export async function idbPutOrder<T extends { orderId: string; placedAt: string }>(
  order: T,
) {
  try {
    await runTransaction<IDBValidKey>(STORES.orders, "readwrite", (store) =>
      store.put(order),
    );
  } catch {
    /* ignore */
  }
}

export async function idbGetOrder<T extends { orderId: string }>(
  orderId: string,
): Promise<T | undefined> {
  try {
    return await runTransaction<T | undefined>(STORES.orders, "readonly", (store) =>
      store.get(orderId),
    );
  } catch {
    return undefined;
  }
}

export async function idbGetLatestOrder<
  T extends { orderId: string; placedAt: string },
>(): Promise<T | undefined> {
  try {
    return await openDb().then(
      (db) =>
        new Promise<T | undefined>((resolve, reject) => {
          const tx = db.transaction(STORES.orders, "readonly");
          const store = tx.objectStore(STORES.orders);
          const index = store.index("placedAt");
          const request = index.openCursor(null, "prev");
          request.onerror = () =>
            reject(request.error ?? new Error("IDB cursor failed"));
          request.onsuccess = () => {
            const cursor = request.result;
            resolve(cursor ? (cursor.value as T) : undefined);
          };
        }),
    );
  } catch {
    return undefined;
  }
}
