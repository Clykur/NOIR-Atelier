import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingBag, Trash2, ArrowRight, Diamond } from "lucide-react";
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
            className="fixed inset-0 z-[60] bg-background/70 backdrop-blur-md"
            onClick={() => setIsDrawerOpen(false)}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 32 }}
            className="fixed right-0 top-0 bottom-0 z-[70] w-full max-w-[420px] bg-background border-l border-border/50 flex flex-col"
          >
            {/* Red top accent */}
            <div className="h-0.5 bg-primary w-full shrink-0" />

            {/* Header */}
            <div className="flex items-center justify-between px-7 py-5 border-b border-border/30">
              <div className="flex items-center gap-3">
                <span className="font-sans text-xs uppercase tracking-[0.3em] font-medium">
                  Your Atelier
                </span>
                <AnimatePresence>
                  {cartCount > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="text-[10px] bg-primary text-primary-foreground px-2 py-0.5 tracking-wider"
                    >
                      {cartCount}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
              <button
                onClick={() => setIsDrawerOpen(false)}
                className="p-1.5 text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto py-3">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center px-8">
                  <ShoppingBag className="w-10 h-10 text-muted-foreground/20 mb-5" />
                  <p className="text-xs text-muted-foreground uppercase tracking-[0.3em] mb-6">Your cart is empty</p>
                  <button
                    onClick={() => setIsDrawerOpen(false)}
                    className="text-xs uppercase tracking-[0.2em] text-primary border-b border-primary/40 pb-px hover:border-primary transition-colors"
                  >
                    Discover the Collection
                  </button>
                </div>
              ) : (
                <div className="divide-y divide-border/25">
                  {items.map((item) => (
                    <motion.div
                      key={`${item.id}-${item.size}`}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, height: 0, overflow: "hidden" }}
                      className="flex gap-4 px-7 py-5"
                    >
                      <div className="w-[60px] h-[80px] bg-card shrink-0 overflow-hidden">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" style={{ filter: "brightness(0.9)" }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-medium tracking-wide mb-0.5 truncate">{item.name}</h4>
                        <p className="text-[10px] text-primary uppercase tracking-[0.25em] mb-3">Size: {item.size}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                              className="w-7 h-7 border border-border/50 text-sm flex items-center justify-center hover:border-primary/50 hover:text-primary transition-all"
                            >
                              −
                            </button>
                            <span className="text-sm w-4 text-center tabular-nums">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                              className="w-7 h-7 border border-border/50 text-sm flex items-center justify-center hover:border-primary/50 hover:text-primary transition-all"
                            >
                              +
                            </button>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-sm tabular-nums">${item.price * item.quantity}</span>
                            <button
                              onClick={() => removeItem(item.id, item.size)}
                              className="text-muted-foreground hover:text-primary transition-colors"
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
              <div className="border-t border-border/30 px-7 py-6 space-y-5">
                {/* Complimentary note */}
                {cartTotal >= 300 && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-[10px] uppercase tracking-[0.25em] text-primary text-center"
                  >
                    <Diamond className="w-2.5 h-2.5 inline mr-1 fill-primary" />
                    Complimentary shipping unlocked
                  </motion.p>
                )}

                <div className="flex justify-between items-center">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Subtotal</span>
                  <span className="font-medium text-base tabular-nums">${cartTotal}</span>
                </div>
                <p className="text-[10px] text-muted-foreground leading-relaxed">Taxes and duties calculated at checkout.</p>

                <motion.button
                  className="w-full bg-primary text-primary-foreground py-4 text-xs uppercase tracking-[0.25em] flex items-center justify-center gap-3 hover:bg-primary/90 transition-colors"
                  whileTap={{ scale: 0.98 }}
                >
                  Proceed to Checkout
                  <ArrowRight className="w-3.5 h-3.5" />
                </motion.button>
                <button
                  onClick={() => setIsDrawerOpen(false)}
                  className="w-full text-center text-[10px] uppercase tracking-[0.25em] text-muted-foreground hover:text-foreground transition-colors py-1"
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
