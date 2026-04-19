import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useCart } from "./CartContext";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { cartCount, setIsDrawerOpen } = useCart();
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isHome = location === "/";

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 border-b border-transparent ${
          isScrolled || !isHome
            ? "bg-background/90 backdrop-blur-md border-border/50 py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <button
              className="md:hidden text-foreground"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu className="w-5 h-5" />
            </button>
            <Link href="/" className="text-xl md:text-2xl font-bold tracking-[0.2em] uppercase">
              NOIR ATELIER
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-12">
            <Link href="/shop" className="text-sm uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors">
              Shop
            </Link>
            <Link href="/about" className="text-sm uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors">
              About
            </Link>
          </div>

          <div className="flex items-center">
            <button
              onClick={() => setIsDrawerOpen(true)}
              className="relative flex items-center justify-center p-2 text-foreground active:scale-95 transition-transform"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 w-4 h-4 flex items-center justify-center bg-primary text-primary-foreground text-[10px] font-bold rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-background flex flex-col"
          >
            <div className="p-6 flex justify-end">
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 text-muted-foreground hover:text-foreground"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="flex-1 flex flex-col items-center justify-center gap-8">
              <Link href="/" onClick={() => setMobileMenuOpen(false)} className="text-2xl uppercase tracking-widest">
                Home
              </Link>
              <Link href="/shop" onClick={() => setMobileMenuOpen(false)} className="text-2xl uppercase tracking-widest">
                Shop
              </Link>
              <Link href="/about" onClick={() => setMobileMenuOpen(false)} className="text-2xl uppercase tracking-widest">
                About
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
