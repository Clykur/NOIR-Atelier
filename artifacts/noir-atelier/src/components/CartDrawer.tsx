import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingBag, Trash2, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { useCart } from "./CartContext";

export function CartDrawer() {
  const { items, isDrawerOpen, setIsDrawerOpen, removeItem, updateQuantity, cartTotal, cartCount } = useCart();

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-background/60 backdrop-blur-sm"
            onClick={() => setIsDrawerOpen(false)}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 280, damping: 30 }}
            className="fixed right-0 top-0 bottom-0 z-[70] w-full max-w-md bg-card border-l border-border/50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-border/30">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-4 h-4" />
                <span className="text-xs uppercase tracking-widest font-medium">
                  Your Cart
                  {cartCount > 0 && <span className="ml-2 text-muted-foreground">({cartCount})</span>}
                </span>
              </div>
              <button
                onClick={() => setIsDrawerOpen(false)}
                className="p-1.5 text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto py-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center px-6">
                  <ShoppingBag className="w-10 h-10 text-muted-foreground/30 mb-4" />
                  <p className="text-sm text-muted-foreground uppercase tracking-widest mb-6">Your cart is empty</p>
                  <button
                    onClick={() => setIsDrawerOpen(false)}
                    className="text-xs uppercase tracking-widest border-b border-primary pb-px"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <div className="space-y-0 divide-y divide-border/30">
                  {items.map((item) => (
                    <motion.div
                      key={`${item.id}-${item.size}`}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, height: 0 }}
                      className="flex gap-4 px-6 py-5"
                    >
                      <div className="w-16 h-20 bg-background/50 shrink-0 overflow-hidden">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-medium tracking-wide mb-0.5 truncate">{item.name}</h4>
                        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-3">Size: {item.size}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                              className="w-7 h-7 border border-border/50 text-sm flex items-center justify-center hover:border-foreground/30 transition-colors"
                            >
                              −
                            </button>
                            <span className="text-sm w-4 text-center">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                              className="w-7 h-7 border border-border/50 text-sm flex items-center justify-center hover:border-foreground/30 transition-colors"
                            >
                              +
                            </button>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-sm text-muted-foreground">${item.price * item.quantity}</span>
                            <button
                              onClick={() => removeItem(item.id, item.size)}
                              className="text-muted-foreground hover:text-destructive transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-border/30 px-6 py-6 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-xs uppercase tracking-widest text-muted-foreground">Subtotal</span>
                  <span className="font-medium text-base">${cartTotal}</span>
                </div>
                <p className="text-xs text-muted-foreground">Shipping and taxes calculated at checkout.</p>
                <motion.button
                  className="w-full bg-foreground text-background py-4 text-xs uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-foreground/90 transition-colors"
                  whileTap={{ scale: 0.98 }}
                >
                  Checkout
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
                <button
                  onClick={() => setIsDrawerOpen(false)}
                  className="w-full text-center text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors py-1"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
