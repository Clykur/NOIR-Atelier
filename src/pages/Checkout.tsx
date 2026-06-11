import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeft, Lock } from "lucide-react";
import { useCart } from "@/components/layout/CartContext";
import { LoadingButton } from "@/components/ui/loading-button";
import {
  computeOrderSummary,
  placeOrder,
  type CheckoutDetails,
} from "@/lib/checkout";
import { saveOrderSession } from "@/lib/order-session";
import { toast } from "@/hooks/use-toast";
import { useIsMounted } from "@/hooks/use-is-mounted";

const checkoutSchema = z.object({
  email: z.string().email("Enter a valid email"),
  firstName: z.string().min(1, "Required"),
  lastName: z.string().min(1, "Required"),
  address: z.string().min(3, "Enter your address"),
  city: z.string().min(2, "Required"),
  postalCode: z.string().min(3, "Required"),
  country: z.string().min(2, "Required"),
});

type CheckoutFormValues = z.infer<typeof checkoutSchema>;

export default function Checkout() {
  const [, setLocation] = useLocation();
  const { items, cartCount, isHydrated } = useCart();
  const [submitting, setSubmitting] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const orderPlacedRef = useRef(false);
  const mounted = useIsMounted();
  const abortRef = useRef<AbortController | null>(null);

  const summary = computeOrderSummary(items);

  const form = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      email: "",
      firstName: "",
      lastName: "",
      address: "",
      city: "",
      postalCode: "",
      country: "United States",
    },
  });

  useEffect(() => {
    if (!isHydrated || orderPlacedRef.current) return;
    if (items.length === 0) {
      setLocation("/shop");
    }
  }, [isHydrated, items.length, setLocation]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const onSubmit = form.handleSubmit(async (values) => {
    if (submitting || items.length === 0) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setSubmitting(true);

    try {
      const details: CheckoutDetails = values;
      const result = await placeOrder(details, items, controller.signal);

      if (!mounted.current) return;

      saveOrderSession({
        orderId: result.orderId,
        placedAt: result.placedAt,
        email: values.email,
        total: summary.total,
        itemCount: cartCount,
      });

      orderPlacedRef.current = true;
      setOrderComplete(true);
      setLocation("/order/confirmation");
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      toast({
        variant: "destructive",
        title: "Checkout failed",
        description:
          error instanceof Error ? error.message : "Please try again.",
      });
    } finally {
      if (mounted.current) setSubmitting(false);
    }
  });

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
          Loading checkout…
        </p>
      </div>
    );
  }

  if (items.length === 0 && !orderComplete) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
          Redirecting…
        </p>
      </div>
    );
  }

  if (orderComplete) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
          Order placed — redirecting…
        </p>
      </div>
    );
  }

  const fieldClass =
    "w-full bg-transparent border border-border/50 px-4 py-3 text-sm focus:outline-none focus:border-primary/60 transition-colors";

  return (
    <div className="min-h-screen bg-background text-foreground pt-28 pb-16">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        <Link href="/shop">
          <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-primary transition-colors cursor-pointer mb-10">
            <ArrowLeft className="w-3.5 h-3.5" />
            Continue shopping
          </span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-7">
            <h1 className="font-serif text-4xl italic font-light mb-2">
              Checkout
            </h1>
            <p className="text-sm text-muted-foreground mb-10">
              Secure guest checkout — no account required.
            </p>

            <form onSubmit={onSubmit} className="space-y-8" noValidate>
              <section className="space-y-4">
                <h2 className="text-[10px] uppercase tracking-[0.35em] text-muted-foreground">
                  Contact
                </h2>
                <div>
                  <input
                    {...form.register("email")}
                    type="email"
                    autoComplete="email"
                    placeholder="Email"
                    className={fieldClass}
                  />
                  {form.formState.errors.email && (
                    <p className="text-[10px] text-destructive mt-1">
                      {form.formState.errors.email.message}
                    </p>
                  )}
                </div>
              </section>

              <section className="space-y-4">
                <h2 className="text-[10px] uppercase tracking-[0.35em] text-muted-foreground">
                  Shipping
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <input
                      {...form.register("firstName")}
                      autoComplete="given-name"
                      placeholder="First name"
                      className={fieldClass}
                    />
                    {form.formState.errors.firstName && (
                      <p className="text-[10px] text-destructive mt-1">
                        {form.formState.errors.firstName.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <input
                      {...form.register("lastName")}
                      autoComplete="family-name"
                      placeholder="Last name"
                      className={fieldClass}
                    />
                    {form.formState.errors.lastName && (
                      <p className="text-[10px] text-destructive mt-1">
                        {form.formState.errors.lastName.message}
                      </p>
                    )}
                  </div>
                </div>
                <input
                  {...form.register("address")}
                  autoComplete="street-address"
                  placeholder="Address"
                  className={fieldClass}
                />
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <input
                    {...form.register("city")}
                    autoComplete="address-level2"
                    placeholder="City"
                    className={fieldClass}
                  />
                  <input
                    {...form.register("postalCode")}
                    autoComplete="postal-code"
                    placeholder="Postal code"
                    className={fieldClass}
                  />
                  <input
                    {...form.register("country")}
                    autoComplete="country-name"
                    placeholder="Country"
                    className={fieldClass}
                  />
                </div>
              </section>

              <LoadingButton
                type="submit"
                loading={submitting}
                loadingLabel="Processing payment"
                className="w-full sm:w-auto bg-primary text-primary-foreground px-10 py-4 text-xs uppercase tracking-[0.25em] hover:bg-primary/90"
              >
                <Lock className="w-4 h-4" />
                Place order · ${summary.total}
              </LoadingButton>
            </form>
          </div>

          <aside className="lg:col-span-5 border border-border/30 p-6 md:p-8 h-fit">
            <h2 className="text-[10px] uppercase tracking-[0.35em] text-muted-foreground mb-6">
              Order summary
            </h2>
            <ul className="space-y-4 mb-6 max-h-64 overflow-y-auto">
              {items.map((item) => (
                <li
                  key={`${item.id}-${item.size}`}
                  className="flex gap-3 text-sm"
                >
                  <img
                    src={item.image}
                    alt=""
                    className="w-12 h-16 object-cover bg-card shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="truncate font-medium">{item.name}</p>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-wider">
                      {item.size} × {item.quantity}
                    </p>
                  </div>
                  <span className="tabular-nums shrink-0">
                    ${item.price * item.quantity}
                  </span>
                </li>
              ))}
            </ul>
            <dl className="space-y-2 text-sm border-t border-border/30 pt-4">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Subtotal</dt>
                <dd className="tabular-nums">${summary.subtotal}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Shipping</dt>
                <dd className="tabular-nums">
                  {summary.shipping === 0 ? "Complimentary" : `$${summary.shipping}`}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Estimated tax</dt>
                <dd className="tabular-nums">${summary.tax}</dd>
              </div>
              <div className="flex justify-between pt-2 text-base font-medium">
                <dt>Total</dt>
                <dd className="tabular-nums">${summary.total}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </div>
  );
}
