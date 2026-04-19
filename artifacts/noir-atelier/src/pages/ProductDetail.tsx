import { useState } from "react";
import { useRoute, Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, ArrowLeft, ArrowRight, Truck, RefreshCw, AlertCircle } from "lucide-react";
import { products } from "@/lib/data";
import { useCart } from "@/components/CartContext";

export default function ProductDetail() {
  const [, params] = useRoute("/product/:id");
  const { addItem } = useCart();
  const product = products.find((p) => p.id === params?.id);

  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [activeImage, setActiveImage] = useState(0);
  const [addedToCart, setAddedToCart] = useState(false);
  const [sizeError, setSizeError] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
        <div className="text-center">
          <p className="text-muted-foreground uppercase tracking-widest text-sm mb-4">Product not found</p>
          <Link href="/shop">
            <span className="text-xs uppercase tracking-widest border-b border-primary cursor-pointer">Back to Shop</span>
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      setSizeError(true);
      setTimeout(() => setSizeError(false), 2000);
      return;
    }
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: selectedSize,
    });
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2500);
  };

  const related = products.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 3);

  return (
    <div className="bg-background text-foreground min-h-screen">
      <div className="container mx-auto px-6 md:px-12 pt-28 md:pt-36 pb-20">

        {/* Back */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <Link href="/shop">
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
              <ArrowLeft className="w-3.5 h-3.5" />
              All Pieces
            </span>
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 xl:gap-20">

          {/* Image Gallery */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex gap-3">
              {/* Thumbnails */}
              {product.images.length > 1 && (
                <div className="flex flex-col gap-2 w-14 shrink-0">
                  {product.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImage(i)}
                      className={`aspect-square overflow-hidden border transition-all ${
                        activeImage === i ? "border-primary" : "border-border/30 opacity-50 hover:opacity-80"
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              {/* Main Image */}
              <div className="flex-1 relative overflow-hidden aspect-[3/4] bg-card">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeImage}
                    src={product.images[activeImage]}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  />
                </AnimatePresence>

                {/* Nav Arrows */}
                {product.images.length > 1 && (
                  <div className="absolute bottom-4 right-4 flex gap-2">
                    <button
                      onClick={() => setActiveImage((prev) => Math.max(0, prev - 1))}
                      className="w-8 h-8 bg-background/80 backdrop-blur-sm flex items-center justify-center hover:bg-background transition-colors"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => setActiveImage((prev) => Math.min(product.images.length - 1, prev + 1))}
                      className="w-8 h-8 bg-background/80 backdrop-blur-sm flex items-center justify-center hover:bg-background transition-colors"
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="flex flex-col"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-primary mb-3">{product.category}</p>
            <h1 className="font-sans text-3xl md:text-4xl font-bold uppercase tracking-tight mb-4">{product.name}</h1>
            <p className="text-2xl text-foreground mb-6">${product.price}</p>

            <div className="w-12 h-px bg-border/50 mb-6" />

            <p className="text-muted-foreground leading-relaxed mb-8 text-sm md:text-base">{product.description}</p>

            {/* Urgency */}
            <div className="flex items-center gap-2 mb-6 text-primary text-xs uppercase tracking-widest">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>Only 5 left in this colorway</span>
            </div>

            {/* Size Selector */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-3">
                <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">Select Size</p>
                {sizeError && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-xs text-destructive uppercase tracking-wider"
                  >
                    Please select a size
                  </motion.p>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <motion.button
                    key={size}
                    onClick={() => { setSelectedSize(size); setSizeError(false); }}
                    className={`min-w-[44px] h-11 px-3 text-xs uppercase tracking-wider border transition-all ${
                      selectedSize === size
                        ? "border-primary bg-primary/10 text-foreground"
                        : sizeError
                        ? "border-destructive/50 text-muted-foreground hover:border-foreground/30"
                        : "border-border/50 text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                    }`}
                    whileTap={{ scale: 0.95 }}
                  >
                    {size}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Add to Cart */}
            <motion.button
              onClick={handleAddToCart}
              className={`w-full py-4 text-sm uppercase tracking-widest flex items-center justify-center gap-3 transition-all ${
                addedToCart
                  ? "bg-primary/80 text-primary-foreground"
                  : "bg-foreground text-background hover:bg-foreground/90"
              }`}
              whileTap={{ scale: 0.98 }}
            >
              <ShoppingBag className="w-4 h-4" />
              {addedToCart ? "Added to Cart" : "Add to Cart"}
            </motion.button>

            {/* Info */}
            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3 text-sm text-muted-foreground">
                <Truck className="w-4 h-4 mt-0.5 shrink-0" />
                <span>Free worldwide shipping on orders over $300. Estimated 3–5 business days.</span>
              </div>
              <div className="flex items-start gap-3 text-sm text-muted-foreground">
                <RefreshCw className="w-4 h-4 mt-0.5 shrink-0" />
                <span>Easy returns within 30 days. No questions asked.</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-24 md:mt-32 border-t border-border/30 pt-16">
            <div className="flex items-end justify-between mb-10">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-primary mb-2">You May Also Like</p>
                <h2 className="font-sans text-2xl md:text-3xl font-bold uppercase tracking-tight">More {product.category}</h2>
              </div>
              <Link href="/shop">
                <span className="hidden md:inline-flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                  View All <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((rel) => (
                <Link key={rel.id} href={`/product/${rel.id}`}>
                  <div className="group cursor-pointer">
                    <div className="overflow-hidden aspect-[3/4] mb-3 bg-card">
                      <img
                        src={rel.image}
                        alt={rel.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    </div>
                    <h3 className="text-sm font-medium tracking-wide mb-0.5">{rel.name}</h3>
                    <p className="text-sm text-muted-foreground">${rel.price}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="py-10 border-t border-border/30">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <p className="font-sans text-base font-bold tracking-[0.2em] uppercase">NOIR ATELIER</p>
            <nav className="flex gap-6">
              <Link href="/shop"><span className="text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors cursor-pointer">Shop</span></Link>
              <Link href="/about"><span className="text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors cursor-pointer">About</span></Link>
            </nav>
          </div>
          <div className="mt-6 pt-6 border-t border-border/30">
            <p className="text-xs text-muted-foreground">&copy; {new Date().getFullYear()} NOIR Atelier.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
