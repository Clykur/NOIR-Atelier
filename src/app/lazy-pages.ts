import {
  lazy,
  type ComponentType,
  type LazyExoticComponent,
} from "react";
import Home from "@/pages/Home";

export { Home as HomePageEager };

export const ShopPage = lazy(() => import("@/pages/Shop"));
export const AboutPage = lazy(() => import("@/pages/About"));
export const ProductDetailPage = lazy(() => import("@/pages/ProductDetail"));
export const CheckoutPage = lazy(() => import("@/pages/Checkout"));
export const OrderConfirmationPage = lazy(
  () => import("@/pages/OrderConfirmation"),
);
export const NotFoundPage = lazy(() => import("@/pages/not-found"));

type PageModule = { default: ComponentType };

const prefetchers: Record<string, () => Promise<PageModule>> = {
  "/shop": () => import("@/pages/Shop"),
  "/about": () => import("@/pages/About"),
};

export function prefetchRoute(href: string) {
  if (href === "/") return;
  if (href.startsWith("/product/")) {
    void import("@/pages/ProductDetail");
    return;
  }
  const load = prefetchers[href];
  if (load) void load();
}

export type AppPage = ComponentType | LazyExoticComponent<ComponentType>;

export function resolvePage(location: string): AppPage {
  const pathname = location.split("?")[0]?.split("#")[0] || "/";
  if (pathname === "/") return Home;
  if (pathname === "/shop") return ShopPage;
  if (pathname === "/about") return AboutPage;
  if (pathname === "/checkout") return CheckoutPage;
  if (pathname === "/order/confirmation") return OrderConfirmationPage;
  if (pathname.startsWith("/product/")) return ProductDetailPage;
  return NotFoundPage;
}

export function prefetchCommonRoutes() {
  const idle =
    window.requestIdleCallback ?? ((cb: () => void) => setTimeout(cb, 600));
  idle(() => {
    void import("@/pages/Shop");
    void import("@/pages/About");
    void import("@/pages/ProductDetail");
  });
}
