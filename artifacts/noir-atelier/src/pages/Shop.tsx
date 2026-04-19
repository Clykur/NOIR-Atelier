import { useState, useRef } from "react";
import { Link } from "wouter";
import { motion, useInView } from "framer-motion";
import { SlidersHorizontal, X, ArrowRight } from "lucide-react";
import { products, Product } from "@/lib/data";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const CATEGORIES = ["All", "Outerwear", "Tops", "Bottoms"];
const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];

export default function Shop() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [priceMax, setPriceMax] = useState(500);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  const filtered = products.filter((p: Product) => {
    const catMatch = selectedCategory === "All" || p.category === selectedCategory;
    const sizeMatch = !selectedSize || p.sizes.includes(selectedSize);
    const priceMatch = p.price <= priceMax;
    return catMatch && sizeMatch && priceMatch;
  });

  return (
    <div className="bg-background text-foreground min-h-screen">
      {/* Page Header */}
      <section className="relative pt-32 pb-12 md:pb-16 border-b border-border/30">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-xs uppercase tracking-[0.3em] text-primary mb-3">Collection</p>
            <h1 className="font-sans text-4xl md:text-5xl font-bold uppercase tracking-tight">The Shop</h1>
            <p className="text-muted-foreground mt-3 text-sm tracking-wide">{filtered.length} pieces</p>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-6 md:px-12 py-10 md:py-14">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">

          {/* Filter Toggle (mobile) */}
          <div className="lg:hidden flex items-center justify-between mb-2">
            <button
              onClick={() => setFiltersOpen(!filtersOpen)}
              className="flex items-center gap-2 text-xs uppercase tracking-widest border border-border/50 px-4 py-2.5 hover:border-foreground/30 transition-colors"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              {filtersOpen ? "Close Filters" : "Filters"}
            </button>
            {(selectedCategory !== "All" || selectedSize || priceMax < 500) && (
              <button
                onClick={() => { setSelectedCategory("All"); setSelectedSize(null); setPriceMax(500); }}
                className="flex items-center gap-1 text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="w-3.5 h-3.5" /> Clear
              </button>
            )}
          </div>

          {/* Sidebar Filters */}
          <motion.aside
            className={`lg:w-52 xl:w-60 shrink-0 ${filtersOpen ? "block" : "hidden lg:block"}`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="space-y-8">
              {/* Category */}
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground mb-4">Category</p>
                <div className="space-y-2">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`block text-sm tracking-wide transition-colors ${
                        selectedCategory === cat
                          ? "text-foreground font-medium"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {selectedCategory === cat && <span className="text-primary mr-2">—</span>}
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size */}
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground mb-4">Size</p>
                <div className="flex flex-wrap gap-2">
                  {SIZES.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(selectedSize === size ? null : size)}
                      className={`w-10 h-10 text-xs uppercase tracking-wider border transition-all ${
                        selectedSize === size
                          ? "border-primary bg-primary/10 text-foreground"
                          : "border-border/50 text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price */}
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground mb-4">
                  Max Price — <span className="text-foreground">${priceMax}</span>
                </p>
                <input
                  type="range"
                  min="100"
                  max="500"
                  step="25"
                  value={priceMax}
                  onChange={(e) => setPriceMax(Number(e.target.value))}
                  className="w-full accent-primary"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>$100</span>
                  <span>$500</span>
                </div>
              </div>

              {/* Clear (desktop) */}
              {(selectedCategory !== "All" || selectedSize || priceMax < 500) && (
                <button
                  onClick={() => { setSelectedCategory("All"); setSelectedSize(null); setPriceMax(500); }}
                  className="hidden lg:flex items-center gap-1 text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X className="w-3.5 h-3.5" /> Clear filters
                </button>
              )}
            </div>
          </motion.aside>

          {/* Product Grid */}
          <div className="flex-1" ref={ref}>
            {filtered.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center py-24 text-center"
              >
                <p className="text-muted-foreground text-sm uppercase tracking-widest mb-4">No pieces found</p>
                <button
                  onClick={() => { setSelectedCategory("All"); setSelectedSize(null); setPriceMax(500); }}
                  className="text-xs uppercase tracking-widest text-foreground border-b border-primary"
                >
                  Clear filters
                </button>
              </motion.div>
            ) : (
              <motion.div
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
                variants={stagger}
                className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 md:gap-7"
              >
                {filtered.map((product: Product) => (
                  <motion.div key={product.id} variants={fadeUp}>
                    <Link href={`/product/${product.id}`}>
                      <div className="group cursor-pointer">
                        <div className="relative overflow-hidden aspect-[3/4] mb-4 bg-card">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-background/0 group-hover:bg-background/20 transition-colors duration-500" />
                          <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <span className="bg-background/80 backdrop-blur-sm text-foreground text-[10px] uppercase tracking-widest px-3 py-1.5">
                              {product.category}
                            </span>
                          </div>
                        </div>
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="font-sans font-medium text-sm tracking-wide mb-1">{product.name}</h3>
                            <div className="flex gap-1 flex-wrap">
                              {product.sizes.slice(0, 4).map((s) => (
                                <span key={s} className="text-[10px] text-muted-foreground">{s}</span>
                              ))}
                              {product.sizes.length > 4 && <span className="text-[10px] text-muted-foreground">+{product.sizes.length - 4}</span>}
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground">${product.price}</p>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-10 md:py-14 border-t border-border/30 mt-8">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <p className="font-sans text-lg font-bold tracking-[0.2em] uppercase mb-2">NOIR ATELIER</p>
              <p className="text-xs text-muted-foreground tracking-wider">Designed with intent. Worn with identity.</p>
            </div>
            <nav className="flex flex-wrap gap-6 md:gap-8">
              {[["Shop", "/shop"], ["About", "/about"]].map(([label, href]) => (
                <Link key={href} href={href}>
                  <span className="text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors cursor-pointer">{label}</span>
                </Link>
              ))}
            </nav>
          </div>
          <div className="mt-8 pt-6 border-t border-border/30">
            <p className="text-xs text-muted-foreground">&copy; {new Date().getFullYear()} NOIR Atelier. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
