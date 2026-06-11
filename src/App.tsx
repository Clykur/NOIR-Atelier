import { useEffect } from "react";
import { Router as WouterRouter } from "wouter";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CartProvider } from "@/components/layout/CartContext";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { Navbar } from "@/components/layout/Navbar";
import { AppRouter } from "@/app/AppRouter";
import { prefetchCommonRoutes } from "@/app/lazy-pages";

function AppShell() {
  useEffect(() => {
    prefetchCommonRoutes();
  }, []);

  return (
    <>
      <Navbar />
      <CartDrawer />
      <AppRouter />
    </>
  );
}

export default function App() {
  return (
    <TooltipProvider>
      <CartProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <AppShell />
        </WouterRouter>
      </CartProvider>
      <Toaster />
    </TooltipProvider>
  );
}
