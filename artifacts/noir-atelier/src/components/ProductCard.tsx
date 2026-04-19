import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ShoppingBag } from "lucide-react";
import { Product } from "@/lib/data";
import { useCart } from "./CartContext";

interface ProductCardProps {
  product: Product;
  index?: number;
  variant?: "default" | "featured" | "compact";
}

export function ProductCard({ product, index = 0, variant = "default" }: ProductCardProps) {
  const [hovered, setHovered] = useState(false);
  const [quickAdded, setQuickAdded] = useState(false);
  const { addItem } = useCart();

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const defaultSize = product.sizes[1] || product.sizes[0];
    addItem({ id: product.id, name: product.name, price: product.price, image: product.image, size: defaultSize });
    setQuickAdded(true);
    setTimeout(() => setQuickAdded(false), 2000);
  };

  const aspectClass = variant === "compact" ? "aspect-[3/4]" : "aspect-[2/3]";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link href={`/product/${product.id}`}>
        <div
          className="group cursor-pointer"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          {/* ── IMAGE ── */}
          <div className={`relative overflow-hidden ${aspectClass} mb-4 bg-card`}>

            {/* Image: starts greyscale → reveals colour on hover (signature luxury effect) */}
            <motion.img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
              animate={{
                scale: hovered ? 1.07 : 1,
                filter: hovered
                  ? "grayscale(0%) brightness(0.78) contrast(1.08)"
                  : "grayscale(80%) brightness(0.82) contrast(1.05)",
              }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Red gradient sweep from bottom */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-t from-primary/50 via-primary/10 to-transparent"
              animate={{ opacity: hovered ? 1 : 0 }}
              transition={{ duration: 0.5 }}
            />

            {/* Dark vignette always present for depth */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

            {/* Left red border slides down */}
            <motion.div
              className="absolute left-0 top-0 bottom-0 w-[3px] bg-primary origin-top"
              animate={{ scaleY: hovered ? 1 : 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Bottom red border slides right */}
            <motion.div
              className="absolute bottom-0 left-0 right-0 h-[3px] bg-primary origin-left"
              animate={{ scaleX: hovered ? 1 : 0 }}
              transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Tag */}
            {product.tag && (
              <motion.div
                className="absolute top-3 left-3 bg-primary px-3 py-1 z-10"
                animate={{ x: hovered ? 5 : 0 }}
                transition={{ duration: 0.35 }}
              >
                <span className="text-primary-foreground text-[9px] uppercase tracking-[0.3em]">{product.tag}</span>
              </motion.div>
            )}

            {/* Top-right arrow — appears on hover */}
            <motion.div
              className="absolute top-3 right-3 z-10"
              animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0.6, rotate: hovered ? 0 : -10 }}
              transition={{ duration: 0.3, ease: "backOut" }}
            >
              <div className="w-9 h-9 bg-background/90 backdrop-blur-sm flex items-center justify-center">
                <ArrowUpRight className="w-4 h-4 text-primary" />
              </div>
            </motion.div>

            {/* Quick Add — slides up from bottom */}
            <motion.div
              className="absolute bottom-0 left-0 right-0 z-10"
              animate={{ y: hovered ? 0 : "105%" }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            >
              <button
                onClick={handleQuickAdd}
                className={`w-full flex items-center justify-center gap-2 py-3.5 text-[10px] uppercase tracking-[0.28em] font-medium transition-colors duration-200 ${
                  quickAdded
                    ? "bg-primary text-primary-foreground"
                    : "bg-foreground text-background hover:bg-primary hover:text-primary-foreground"
                }`}
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                {quickAdded ? "✓  Added!" : "Quick Add"}
              </button>
            </motion.div>
          </div>

          {/* ── TEXT ── */}
          <div>
            <div className="flex items-start justify-between gap-2 mb-1.5">
              <div className="flex-1 min-w-0">
                {/* Category label — always visible, red on hover */}
                <motion.p
                  className="text-[10px] uppercase tracking-[0.35em] mb-1 transition-colors"
                  animate={{ color: hovered ? "hsl(348 68% 58%)" : "hsl(0 0% 45%)" }}
                  transition={{ duration: 0.25 }}
                >
                  {product.category}
                </motion.p>

                {/* Product name */}
                <motion.h3
                  className="font-sans font-medium text-sm tracking-wide truncate"
                  animate={{ color: hovered ? "hsl(348 68% 72%)" : "hsl(30 10% 96%)" }}
                  transition={{ duration: 0.3 }}
                >
                  {product.name}
                </motion.h3>
              </div>

              {/* Price */}
              <motion.p
                className="text-sm shrink-0 tabular-nums"
                animate={{ color: hovered ? "hsl(30 10% 96%)" : "hsl(0 0% 50%)" }}
                transition={{ duration: 0.3 }}
              >
                ${product.price}
              </motion.p>
            </div>

            {/* Size pills — fade+slide in on hover */}
            <motion.div
              className="flex gap-1.5 flex-wrap min-h-[18px]"
              animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 5 }}
              transition={{ duration: 0.32, ease: "easeOut" }}
            >
              {product.sizes.slice(0, 5).map((s) => (
                <span key={s} className="text-[9px] text-muted-foreground/60 border border-border/30 px-1.5 py-0.5 leading-tight">
                  {s}
                </span>
              ))}
              {product.sizes.length > 5 && (
                <span className="text-[9px] text-muted-foreground/40">+{product.sizes.length - 5}</span>
              )}
            </motion.div>

            {/* Underline sweep */}
            <motion.div
              className="h-px bg-primary mt-2"
              animate={{ scaleX: hovered ? 1 : 0 }}
              initial={{ scaleX: 0 }}
              style={{ originX: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
