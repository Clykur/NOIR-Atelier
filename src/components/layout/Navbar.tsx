import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { prefetchRoute } from "@/app/lazy-pages";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useCart } from "./CartContext";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { cartCount, setIsDrawerOpen } = useCart();
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isHome = location === "/";

  const navLinks = [
    { label: "Collection", href: "/shop" },
    { label: "Maison", href: "/about" },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled || !isHome
            ? "bg-background/95 backdrop-blur-xl border-b border-border/60 py-4"
            : "bg-transparent py-7"
        }`}
      >
        <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Left: Mobile menu + Logo */}
          <div className="flex items-center gap-6">
            <button
              className="md:hidden text-foreground/80 hover:text-foreground transition-colors"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu className="w-5 h-5" />
            </button>
            <Link
              href="/"
              onMouseEnter={() => prefetchRoute("/")}
              onFocus={() => prefetchRoute("/")}
            >
              <span className="font-sans text-lg md:text-xl font-bold tracking-[0.25em] uppercase cursor-pointer">
                NOIR <span className="text-primary">✦</span> ATELIER
              </span>
            </Link>
          </div>

          {/* Center: Nav links */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                onMouseEnter={() => prefetchRoute(href)}
                onFocus={() => prefetchRoute(href)}
              >
                <motion.span
                  className={`text-xs uppercase tracking-[0.2em] transition-colors cursor-pointer relative group ${
                    location === href ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {label}
                  <span className={`absolute -bottom-1 left-0 h-px bg-primary transition-all duration-300 ${
                    location === href ? "w-full" : "w-0 group-hover:w-full"
                  }`} />
                </motion.span>
              </Link>
            ))}
          </div>

          {/* Right: Cart */}
          <div className="flex items-center">
            <motion.button
              onClick={() => setIsDrawerOpen(true)}
              className="relative flex items-center justify-center p-2 text-foreground/80 hover:text-foreground transition-colors"
              whileTap={{ scale: 0.92 }}
            >
              <ShoppingBag className="w-5 h-5" />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-0.5 -right-0.5 w-4 h-4 flex items-center justify-center bg-primary text-primary-foreground text-[9px] font-bold rounded-full"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Full-Screen Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "-100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "-100%" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[100] bg-background flex flex-col"
          >
            {/* Red accent bar */}
            <div className="absolute top-0 left-0 w-1 h-full bg-primary" />

            <div className="p-6 flex justify-between items-center border-b border-border/30">
              <span className="font-sans text-lg font-bold tracking-[0.25em] uppercase">
                NOIR <span className="text-primary">✦</span> ATELIER
              </span>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 text-muted-foreground hover:text-foreground"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 flex flex-col justify-center pl-12 gap-2">
              {[["Home", "/"], ...navLinks.map(l => [l.label, l.href])].map(([label, href], i) => (
                <motion.div
                  key={href}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.08, duration: 0.5 }}
                >
                  <Link
                    href={href}
                    onClick={() => setMobileMenuOpen(false)}
                    onMouseEnter={() => prefetchRoute(href)}
                    onFocus={() => prefetchRoute(href)}
                  >
                    <span className="block py-4 font-serif text-4xl italic text-foreground/80 hover:text-foreground hover:text-primary transition-colors cursor-pointer">
                      {label}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="p-8 border-t border-border/30">
              <p className="text-xs text-muted-foreground uppercase tracking-widest">
                Designed with intent. Worn with identity.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
