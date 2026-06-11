import type { CartItem } from "@/components/layout/CartContext";

export const COMPLIMENTARY_SHIPPING_THRESHOLD = 300;
export const SHIPPING_FLAT_RATE = 18;

export interface CheckoutDetails {
  email: string;
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
}

export interface OrderSummary {
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
}

export function computeOrderSummary(items: CartItem[]): OrderSummary {
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const shipping =
    subtotal >= COMPLIMENTARY_SHIPPING_THRESHOLD || subtotal === 0
      ? 0
      : SHIPPING_FLAT_RATE;
  const tax = Math.round(subtotal * 0.08 * 100) / 100;
  const total = Math.round((subtotal + shipping + tax) * 100) / 100;
  return { subtotal, shipping, tax, total };
}

export function lineKey(id: string, size: string) {
  return `${id}:${size}`;
}

/** Simulates payment capture — replace with Stripe/etc. in production. */
export async function placeOrder(
  details: CheckoutDetails,
  items: CartItem[],
  signal?: AbortSignal,
): Promise<{ orderId: string; placedAt: string }> {
  if (items.length === 0) {
    throw new Error("Your cart is empty.");
  }
  if (!details.email.trim()) {
    throw new Error("Email is required.");
  }

  await delay(1400, signal);

  if (signal?.aborted) {
    throw new DOMException("Checkout cancelled.", "AbortError");
  }

  const orderId = `NA-${Date.now().toString(36).toUpperCase()}`;
  return { orderId, placedAt: new Date().toISOString() };
}

function delay(ms: number, signal?: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException("Aborted", "AbortError"));
      return;
    }
    const timer = window.setTimeout(() => resolve(), ms);
    signal?.addEventListener(
      "abort",
      () => {
        window.clearTimeout(timer);
        reject(new DOMException("Aborted", "AbortError"));
      },
      { once: true },
    );
  });
}
