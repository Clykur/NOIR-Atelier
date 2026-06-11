import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "wouter";
import { CheckCircle2 } from "lucide-react";
import {
  loadOrderSession,
  clearOrderSession,
  type StoredOrder,
} from "@/lib/order-session";
import { useCart } from "@/components/layout/CartContext";

type ViewState = "loading" | "ready" | "invalid";

export default function OrderConfirmation() {
  const [, setLocation] = useLocation();
  const { clearCart } = useCart();
  const cartClearedRef = useRef(false);
  const [view, setView] = useState<ViewState>("loading");
  const [order, setOrder] = useState<StoredOrder | null>(null);

  useEffect(() => {
    let cancelled = false;

    void loadOrderSession().then((session) => {
      if (cancelled) return;

      if (!session?.orderId) {
        setView("invalid");
        return;
      }

      setOrder(session);
      setView("ready");

      if (!cartClearedRef.current) {
        cartClearedRef.current = true;
        clearCart();
      }
    });

    return () => {
      cancelled = true;
    };
  }, [clearCart]);

  useEffect(() => {
    if (view !== "invalid") return;
    const timer = window.setTimeout(() => setLocation("/"), 100);
    return () => window.clearTimeout(timer);
  }, [view, setLocation]);

  if (view === "loading") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center pt-24">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
          Confirming your order…
        </p>
      </div>
    );
  }

  if (view === "invalid" || !order) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center pt-24">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
          Redirecting…
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center px-6 pt-28 pb-16">
      <div className="max-w-lg w-full text-center">
        <CheckCircle2 className="w-14 h-14 text-primary mx-auto mb-6" />
        <p className="text-[10px] uppercase tracking-[0.4em] text-primary mb-3">
          Order confirmed
        </p>
        <h1 className="font-serif text-4xl italic font-light mb-4">
          Thank you
        </h1>
        <p className="text-sm text-muted-foreground leading-relaxed mb-8">
          A confirmation will be sent to{" "}
          <span className="text-foreground">{order.email}</span>.
        </p>

        <div className="border border-border/40 p-6 mb-10 text-left space-y-3 text-sm">
          <div className="flex justify-between gap-4">
            <span className="text-muted-foreground uppercase tracking-wider text-[10px]">
              Order
            </span>
            <span className="font-medium tabular-nums">{order.orderId}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-muted-foreground uppercase tracking-wider text-[10px]">
              Total paid
            </span>
            <span className="tabular-nums">${order.total}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-muted-foreground uppercase tracking-wider text-[10px]">
              Items
            </span>
            <span>{order.itemCount}</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/shop">
            <span
              className="inline-block w-full sm:w-auto px-8 py-3 bg-primary text-primary-foreground text-xs uppercase tracking-[0.25em] cursor-pointer hover:bg-primary/90 transition-colors"
              onClick={() => clearOrderSession()}
            >
              Continue shopping
            </span>
          </Link>
          <Link href="/">
            <span
              className="inline-block w-full sm:w-auto px-8 py-3 border border-border/50 text-xs uppercase tracking-[0.25em] text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
              onClick={() => clearOrderSession()}
            >
              Back home
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}
