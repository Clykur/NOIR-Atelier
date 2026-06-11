import { useState, useEffect } from "react";
import { useRoute, Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, ArrowLeft, ArrowRight, Truck, RefreshCw, AlertCircle, ChevronDown } from "lucide-react";
import { LoadingButton } from "@/components/ui/loading-button";
import { products } from "@/lib/data";
import { useCart } from "@/components/layout/CartContext";

const Footer = () => (
  <footer className="py-12 border-t border-border/20 mt-10">
    <div className="container mx-auto px-6 md:px-12">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <p className="font-sans text-lg font-bold tracking-[0.25em] uppercase">
          NOIR <span className="text-primary">✦</span> ATELIER
        </p>
        <nav className="flex gap-8">
          <Link href="/shop"><span className="text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-primary transition-colors cursor-pointer">Collection</span></Link>
          <Link href="/about"><span className="text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-primary transition-colors cursor-pointer">Maison</span></Link>
        </nav>
      </div>
      <div className="mt-6 pt-6 border-t border-border/20">
        <p className="text-xs text-muted-foreground">&copy; {new Date().getFullYear()} NOIR Atelier.</p>
      </div>
    </div>
  </footer>
);

export default function ProductDetail() {
  const [, params] = useRoute("/product/:id");
  const { addItem, isAdding } = useCart();
  const product = products.find((p) => p.id === params?.id);

  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [activeImage, setActiveImage] = useState(0);
  const [sizeError, setSizeError] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);

  const addingToCart =
    selectedSize != null && isAdding(product?.id ?? "", selectedSize);

  useEffect(() => {
    if (!sizeError) return;
    const timer = window.setTimeout(() => setSizeError(false), 2200);
    return () => window.clearTimeout(timer);
  }, [sizeError]);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
        <div className="text-center">
          <div className="w-8 h-px bg-primary mx-auto mb-6" />
          <p className="text-muted-foreground uppercase tracking-[0.2em] text-xs mb-6">Piece not found</p>
          <Link href="/shop">
            <span className="text-xs uppercase tracking-[0.2em] border-b border-primary pb-px cursor-pointer hover:text-primary transition-colors">Return to Collection</span>
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      setSizeError(true);
      return;
    }
    void addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: selectedSize,
    }, { openDrawer: true });
  };

  const related = products.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 3);

  return (
    <div className="bg-background text-foreground min-h-screen">

      {/* Breadcrumb */}
      <div className="container mx-auto px-6 md:px-12 pt-24 md:pt-32 pb-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link href="/shop">
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-primary transition-colors cursor-pointer">
              <ArrowLeft className="w-3.5 h-3.5" />
              The Collection
            </span>
          </Link>
        </motion.div>
      </div>

      <div className="container mx-auto px-6 md:px-12 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 xl:gap-20">

          {/* Image Gallery — takes 7 cols */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex gap-3">
              {/* Thumbnails */}
              {product.images.length > 1 && (
                <div className="flex flex-col gap-2 w-[70px] shrink-0">
                  {product.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImage(i)}
                      className={`aspect-[2/3] overflow-hidden border-2 transition-all duration-300 ${
                        activeImage === i ? "border-primary" : "border-transparent opacity-50 hover:opacity-80"
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              {/* Main image */}
              <div className="flex-1 relative overflow-hidden bg-card" style={{ aspectRatio: "2/3" }}>
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeImage}
                    src={product.images[activeImage]}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    style={{ filter: "brightness(0.92)" }}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  />
                </AnimatePresence>

                {/* Red gradient bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-1/4 bg-gradient-to-t from-primary/10 to-transparent pointer-events-none" />

                {/* Tag */}
                {product.tag && (
                  <div className="absolute top-4 left-4 bg-primary px-3 py-1.5">
                    <span className="text-primary-foreground text-[9px] uppercase tracking-[0.3em]">{product.tag}</span>
                  </div>
                )}

                {/* Image arrows */}
                {product.images.length > 1 && (
                  <div className="absolute bottom-4 right-4 flex gap-2">
                    {[ArrowLeft, ArrowRight].map((Icon, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveImage((prev) =>
                          idx === 0 ? Math.max(0, prev - 1) : Math.min(product.images.length - 1, prev + 1)
                        )}
                        className="w-9 h-9 bg-background/80 backdrop-blur-sm flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all"
                      >
                        <Icon className="w-3.5 h-3.5" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          {/* Product Info — takes 5 cols */}
          <motion.div
            className="lg:col-span-5 flex flex-col justify-start"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-6 h-px bg-primary" />
              <span className="text-primary text-[10px] uppercase tracking-[0.4em]">{product.category}</span>
            </div>

            <h1 className="font-serif text-4xl md:text-5xl italic font-light leading-tight mb-2">{product.name}</h1>
            <div className="flex items-baseline gap-4 mb-7">
              <p className="text-2xl md:text-3xl font-light text-foreground">${product.price}</p>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">USD</p>
            </div>

            <div className="h-px bg-border/40 mb-7" />

            <p className="text-muted-foreground leading-relaxed text-sm md:text-base mb-7">{product.description}</p>

            {/* Urgency */}
            <motion.div
              animate={{ opacity: [1, 0.7, 1] }}
              transition={{ repeat: Infinity, duration: 2.5 }}
              className="flex items-center gap-2 mb-7"
            >
              <AlertCircle className="w-3.5 h-3.5 text-primary" />
              <span className="text-primary text-xs uppercase tracking-[0.25em]">Only 5 remaining in this colorway</span>
            </motion.div>

            {/* Size Selector */}
            <div className="mb-7">
              <div className="flex items-center justify-between mb-4">
                <p className="text-[10px] uppercase tracking-[0.35em] text-muted-foreground">Select Size</p>
                <AnimatePresence>
                  {sizeError && (
                    <motion.p
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0 }}
                      className="text-[10px] text-destructive uppercase tracking-wider"
                    >
                      Please select a size
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <motion.button
                    key={size}
                    onClick={() => { setSelectedSize(size); setSizeError(false); }}
                    className={`min-w-[46px] h-11 px-3 text-xs uppercase tracking-wider border-2 transition-all duration-200 ${
                      selectedSize === size
                        ? "border-primary bg-primary text-primary-foreground"
                        : sizeError
                        ? "border-destructive/40 text-muted-foreground hover:border-primary/40"
                        : "border-border/50 text-muted-foreground hover:border-primary/50 hover:text-foreground"
                    }`}
                    whileTap={{ scale: 0.93 }}
                  >
                    {size}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Add to Cart */}
            <LoadingButton
              onClick={handleAddToCart}
              loading={addingToCart}
              loadingLabel="Adding to cart"
              className="w-full py-4 text-xs uppercase tracking-[0.25em] bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 mb-4"
            >
              <ShoppingBag className="w-4 h-4" />
              Add to Cart
            </LoadingButton>

            <button className="w-full py-3.5 text-xs uppercase tracking-[0.25em] border border-border/50 text-muted-foreground hover:border-primary/40 hover:text-foreground transition-all mb-8">
              Add to Wishlist
            </button>

            {/* Shipping info */}
            <div className="space-y-3 mb-8">
              {[
                { Icon: Truck, text: "Complimentary shipping on orders over $300. Delivered in 3–5 business days." },
                { Icon: RefreshCw, text: "Effortless returns within 30 days. No questions, no conditions." },
              ].map(({ Icon, text }, i) => (
                <div key={i} className="flex items-start gap-3 text-xs text-muted-foreground">
                  <Icon className="w-3.5 h-3.5 mt-0.5 shrink-0 text-primary/60" />
                  <span className="leading-relaxed">{text}</span>
                </div>
              ))}
            </div>

            {/* Details Accordion */}
            <div className="border-t border-border/30">
              <button
                onClick={() => setDetailsOpen(!detailsOpen)}
                className="w-full flex items-center justify-between py-4 text-xs uppercase tracking-[0.25em] text-muted-foreground hover:text-foreground transition-colors"
              >
                Product Details
                <motion.div animate={{ rotate: detailsOpen ? 180 : 0 }} transition={{ duration: 0.3 }}>
                  <ChevronDown className="w-4 h-4" />
                </motion.div>
              </button>
              <AnimatePresence>
                {detailsOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    className="overflow-hidden"
                  >
                    <div className="pb-5 text-xs text-muted-foreground leading-relaxed space-y-2">
                      <p>— Made in Portugal</p>
                      <p>— Hand-finished seam allowances</p>
                      <p>— Dry clean recommended</p>
                      <p>— Carbon-neutral production</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-24 md:mt-32 border-t border-border/30 pt-16">
            <div className="flex items-end justify-between mb-12">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-6 h-px bg-primary" />
                  <span className="text-primary text-[10px] uppercase tracking-[0.4em]">You May Also Like</span>
                </div>
                <h2 className="font-serif text-3xl italic font-light">More {product.category}</h2>
              </div>
              <Link href="/shop">
                <span className="hidden md:inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                  View All <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
              {related.map((rel) => (
                <Link key={rel.id} href={`/product/${rel.id}`}>
                  <div className="group cursor-pointer">
                    <div className="overflow-hidden aspect-[2/3] mb-3 bg-card relative">
                      <img
                        src={rel.image}
                        alt={rel.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                        style={{ filter: "brightness(0.9)" }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </div>
                    <p className="text-[10px] uppercase tracking-[0.3em] text-primary mb-1">{rel.category}</p>
                    <h3 className="text-sm font-medium tracking-wide mb-0.5 group-hover:text-primary/90 transition-colors">{rel.name}</h3>
                    <p className="text-sm text-muted-foreground">${rel.price}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
