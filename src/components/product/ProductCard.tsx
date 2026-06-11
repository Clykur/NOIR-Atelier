import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ShoppingBag, Check } from "lucide-react";
import { prefetchRoute } from "@/app/lazy-pages";
import { Product } from "@/lib/data";
import { useCart } from "@/components/layout/CartContext";
import { LoadingButton } from "@/components/ui/loading-button";
import { CartQuantityStepper } from "@/components/product/CartQuantityStepper";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  index?: number;
  variant?: "default" | "featured" | "compact";
}

export function ProductCard({
  product,
  index = 0,
  variant = "default",
}: ProductCardProps) {
  const [hovered, setHovered] = useState(false);
  const {
    addItem,
    updateQuantity,
    isAdding,
    isPendingLine,
    getProductQuantity,
    getCartLine,
  } = useCart();

  const defaultSize = product.sizes[1] || product.sizes[0];
  const cartLine = getCartLine(product.id, defaultSize);
  const lineQty = cartLine?.quantity ?? 0;
  const totalInCart = getProductQuantity(product.id);
  const inCart = totalInCart > 0;

  const quickAddLoading = isAdding(product.id, defaultSize);
  const stepperPending = isPendingLine(product.id, defaultSize);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    void addItem(
      {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        size: defaultSize,
      },
      { openDrawer: false },
    );
  };

  const handleIncrease = () => {
    if (lineQty === 0) {
      void addItem(
        {
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          size: defaultSize,
        },
        { openDrawer: false },
      );
      return;
    }
    void updateQuantity(product.id, defaultSize, lineQty + 1);
  };

  const handleDecrease = () => {
    if (lineQty <= 0) return;
    void updateQuantity(product.id, defaultSize, lineQty - 1);
  };

  const aspectClass = variant === "compact" ? "aspect-[3/4]" : "aspect-[2/3]";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "rounded-sm transition-shadow duration-300",
        inCart && "ring-2 ring-primary/80 ring-offset-2 ring-offset-background",
      )}
    >
      <div
        className="group"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div className={`relative overflow-hidden ${aspectClass} mb-4 bg-card`}>
          <Link
            href={`/product/${product.id}`}
            onMouseEnter={() => prefetchRoute(`/product/${product.id}`)}
            onFocus={() => prefetchRoute(`/product/${product.id}`)}
            className="absolute inset-0 z-[1]"
            aria-label={`View ${product.name}`}
          />

          <motion.img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover pointer-events-none"
            animate={{
              scale: hovered || inCart ? 1.05 : 1,
              filter:
                hovered || inCart
                  ? "grayscale(0%) brightness(0.78) contrast(1.08)"
                  : "grayscale(80%) brightness(0.82) contrast(1.05)",
            }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          />

          <motion.div
            className="absolute inset-0 bg-gradient-to-t from-primary/50 via-primary/10 to-transparent pointer-events-none"
            animate={{ opacity: hovered || inCart ? 1 : 0 }}
            transition={{ duration: 0.5 }}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

          <motion.div
            className="absolute left-0 top-0 bottom-0 w-[3px] bg-primary origin-top pointer-events-none"
            animate={{ scaleY: hovered || inCart ? 1 : 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          />

          <AnimatePresence>
            {inCart && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="absolute top-3 left-3 z-10 flex items-center gap-1.5 bg-primary px-2.5 py-1.5 pointer-events-none"
              >
                <Check className="w-3 h-3 text-primary-foreground" />
                <span className="text-primary-foreground text-[9px] uppercase tracking-[0.25em]">
                  In cart · {totalInCart}
                </span>
              </motion.div>
            )}
          </AnimatePresence>

          {product.tag && !inCart && (
            <motion.div
              className="absolute top-3 left-3 bg-primary px-3 py-1 z-10 pointer-events-none"
              animate={{ x: hovered ? 5 : 0 }}
              transition={{ duration: 0.35 }}
            >
              <span className="text-primary-foreground text-[9px] uppercase tracking-[0.3em]">
                {product.tag}
              </span>
            </motion.div>
          )}

          <motion.div
            className="absolute top-3 right-3 z-10 pointer-events-none"
            animate={{
              opacity: hovered ? 1 : 0,
              scale: hovered ? 1 : 0.6,
              rotate: hovered ? 0 : -10,
            }}
            transition={{ duration: 0.3, ease: "backOut" }}
          >
            <div className="w-9 h-9 bg-background/90 backdrop-blur-sm flex items-center justify-center">
              <ArrowUpRight className="w-4 h-4 text-primary" />
            </div>
          </motion.div>

          <div className="absolute bottom-0 left-0 right-0 z-10 p-0">
            {inCart ? (
              <CartQuantityStepper
                quantity={lineQty > 0 ? lineQty : totalInCart}
                pending={stepperPending || quickAddLoading}
                onIncrease={handleIncrease}
                onDecrease={handleDecrease}
                className="mx-0 border-x-0 border-b-0"
              />
            ) : (
              <motion.div
                animate={{ y: hovered ? 0 : "105%" }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              >
                <LoadingButton
                  onClick={handleQuickAdd}
                  loading={quickAddLoading}
                  loadingLabel="Adding"
                  className="w-full flex items-center justify-center gap-2 py-3.5 text-[10px] uppercase tracking-[0.28em] font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-colors duration-200"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  Quick Add
                </LoadingButton>
              </motion.div>
            )}
          </div>
        </div>

        <Link
          href={`/product/${product.id}`}
          className="block cursor-pointer"
        >
          <div>
            <div className="flex items-start justify-between gap-2 mb-1.5">
              <div className="flex-1 min-w-0">
                <motion.p
                  className="text-[10px] uppercase tracking-[0.35em] mb-1 transition-colors"
                  animate={{
                    color:
                      hovered || inCart
                        ? "hsl(348 68% 58%)"
                        : "hsl(0 0% 45%)",
                  }}
                  transition={{ duration: 0.25 }}
                >
                  {product.category}
                </motion.p>
                <motion.h3
                  className="font-sans font-medium text-sm tracking-wide truncate"
                  animate={{
                    color:
                      hovered || inCart
                        ? "hsl(348 68% 72%)"
                        : "hsl(30 10% 96%)",
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {product.name}
                </motion.h3>
              </div>
              <motion.p
                className="text-sm shrink-0 tabular-nums"
                animate={{
                  color:
                    hovered || inCart
                      ? "hsl(30 10% 96%)"
                      : "hsl(0 0% 50%)",
                }}
                transition={{ duration: 0.3 }}
              >
                ${product.price}
              </motion.p>
            </div>

            {inCart ? (
              <p className="text-[10px] uppercase tracking-[0.28em] text-primary mb-2">
                Size {defaultSize}
                {lineQty === 0 && totalInCart > 0
                  ? " · other sizes in bag"
                  : ""}
              </p>
            ) : (
              <motion.div
                className="flex gap-1.5 flex-wrap min-h-[18px]"
                animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 5 }}
                transition={{ duration: 0.32, ease: "easeOut" }}
              >
                {product.sizes.slice(0, 5).map((s) => (
                  <span
                    key={s}
                    className="text-[9px] text-muted-foreground/60 border border-border/30 px-1.5 py-0.5 leading-tight"
                  >
                    {s}
                  </span>
                ))}
              </motion.div>
            )}

            <motion.div
              className="h-px bg-primary mt-2"
              animate={{ scaleX: hovered || inCart ? 1 : 0 }}
              initial={{ scaleX: 0 }}
              style={{ originX: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </Link>
      </div>
    </motion.div>
  );
}
