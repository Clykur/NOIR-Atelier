import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { SlidersHorizontal, X, ChevronDown } from "lucide-react";
import { products, Product } from "@/lib/data";
import { ProductCard } from "@/components/product/ProductCard";

const CATEGORIES = ["All", "Outerwear", "Tops", "Bottoms"];
const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];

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

export default function Shop() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [priceMax, setPriceMax] = useState(700);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [sortBy, setSortBy] = useState<"default" | "price-asc" | "price-desc">("default");

  const filtered = products
    .filter((p: Product) => {
      const catMatch = selectedCategory === "All" || p.category === selectedCategory;
      const sizeMatch = !selectedSize || p.sizes.includes(selectedSize);
      const priceMatch = p.price <= priceMax;
      return catMatch && sizeMatch && priceMatch;
    })
    .sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      return 0;
    });

  const clearFilters = () => {
    setSelectedCategory("All");
    setSelectedSize(null);
    setPriceMax(700);
    setSortBy("default");
  };

  const hasActiveFilters = selectedCategory !== "All" || selectedSize !== null || priceMax < 700 || sortBy !== "default";
  const filterKey = `${selectedCategory}-${selectedSize}-${priceMax}-${sortBy}`;

  return (
    <div className="bg-background text-foreground min-h-screen">

      {/* Page Header */}
      <section className="relative pt-28 pb-10 border-b border-border/30 overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-transparent via-primary to-transparent opacity-50" />
        <div className="container mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-primary" />
              <span className="text-primary text-[10px] uppercase tracking-[0.4em]">The Atelier</span>
            </div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <h1 className="font-serif text-5xl md:text-6xl italic font-light leading-tight">
                The <span className="font-sans font-bold not-italic uppercase text-3xl md:text-4xl align-baseline">Collection</span>
              </h1>
              <div className="flex items-center gap-5">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={filtered.length}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-sm text-muted-foreground tabular-nums"
                  >
                    {filtered.length} {filtered.length === 1 ? "piece" : "pieces"}
                  </motion.p>
                </AnimatePresence>
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                    className="appearance-none bg-transparent border border-border/50 text-xs uppercase tracking-[0.15em] text-muted-foreground hover:border-primary/50 hover:text-foreground transition-colors px-4 py-2.5 pr-8 focus:outline-none focus:border-primary/50 cursor-pointer"
                  >
                    <option value="default">Sort</option>
                    <option value="price-asc">Price: Low</option>
                    <option value="price-desc">Price: High</option>
                  </select>
                  <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-muted-foreground pointer-events-none" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-6 md:px-12 py-10 md:py-14">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-14">

          {/* Mobile filter toggle */}
          <div className="lg:hidden flex items-center justify-between">
            <motion.button
              onClick={() => setFiltersOpen(!filtersOpen)}
              className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] border border-border/50 px-4 py-2.5 hover:border-primary/50 hover:text-primary transition-colors"
              whileTap={{ scale: 0.96 }}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              {filtersOpen ? "Hide Filters" : "Filters"}
            </motion.button>
            {hasActiveFilters && (
              <button onClick={clearFilters} className="flex items-center gap-1.5 text-xs uppercase tracking-[0.15em] text-primary hover:text-foreground transition-colors">
                <X className="w-3.5 h-3.5" /> Clear All
              </button>
            )}
          </div>

          {/* Sidebar */}
          <motion.aside
            className={`lg:w-56 shrink-0 ${filtersOpen ? "block" : "hidden lg:block"}`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="space-y-10">
              {/* Category */}
              <div>
                <p className="text-[10px] uppercase tracking-[0.35em] text-muted-foreground mb-5 pb-3 border-b border-border/30">Category</p>
                <div className="space-y-0.5">
                  {CATEGORIES.map((cat) => (
                    <motion.button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`flex items-center gap-3 w-full text-left py-2.5 text-sm transition-all group ${
                        selectedCategory === cat ? "text-primary font-medium" : "text-muted-foreground hover:text-foreground"
                      }`}
                      whileHover={{ x: 4 }}
                      transition={{ duration: 0.2 }}
                    >
                      <motion.span
                        className="block h-px bg-primary overflow-hidden"
                        animate={{ width: selectedCategory === cat ? 16 : 0, opacity: selectedCategory === cat ? 1 : 0 }}
                        transition={{ duration: 0.3 }}
                      />
                      {cat}
                      {selectedCategory === cat && (
                        <motion.span
                          layoutId="cat-count"
                          className="ml-auto text-[10px] text-primary/60"
                        >
                          {products.filter(p => cat === "All" || p.category === cat).length}
                        </motion.span>
                      )}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Size */}
              <div>
                <p className="text-[10px] uppercase tracking-[0.35em] text-muted-foreground mb-5 pb-3 border-b border-border/30">Size</p>
                <div className="flex flex-wrap gap-2">
                  {SIZES.map((size) => (
                    <motion.button
                      key={size}
                      onClick={() => setSelectedSize(selectedSize === size ? null : size)}
                      className={`w-11 h-11 text-xs uppercase tracking-wider border-2 transition-all ${
                        selectedSize === size
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border/50 text-muted-foreground hover:border-primary/50 hover:text-foreground"
                      }`}
                      whileTap={{ scale: 0.9 }}
                      whileHover={{ borderColor: selectedSize === size ? undefined : "hsl(348 68% 45% / 0.5)" }}
                    >
                      {size}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Price */}
              <div>
                <div className="flex justify-between items-baseline mb-5 pb-3 border-b border-border/30">
                  <p className="text-[10px] uppercase tracking-[0.35em] text-muted-foreground">Price</p>
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={priceMax}
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="text-sm text-primary font-medium tabular-nums"
                    >
                      ${priceMax}
                    </motion.span>
                  </AnimatePresence>
                </div>
                <input
                  type="range"
                  min="100"
                  max="700"
                  step="25"
                  value={priceMax}
                  onChange={(e) => setPriceMax(Number(e.target.value))}
                  className="w-full accent-primary cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-muted-foreground mt-2">
                  <span>$100</span>
                  <span>$700</span>
                </div>
              </div>

              {/* Clear filters */}
              <AnimatePresence>
                {hasActiveFilters && (
                  <motion.button
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    onClick={clearFilters}
                    className="hidden lg:flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-primary hover:text-foreground transition-colors group"
                  >
                    <X className="w-3.5 h-3.5 group-hover:rotate-90 transition-transform duration-300" />
                    Clear filters
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          </motion.aside>

          {/* Grid */}
          <div className="flex-1 min-h-[400px]">
            <AnimatePresence mode="wait">
              {filtered.length === 0 ? (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center py-32 text-center"
                >
                  <div className="w-8 h-px bg-primary mx-auto mb-6" />
                  <p className="text-muted-foreground text-sm uppercase tracking-[0.2em] mb-6">No pieces match your selection</p>
                  <button onClick={clearFilters} className="text-xs uppercase tracking-[0.2em] text-primary border-b border-primary/40 pb-px hover:border-primary transition-colors">
                    Reset filters
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key={filterKey}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-5 gap-y-10 md:gap-x-6 md:gap-y-12"
                >
                  {filtered.map((product: Product, i) => (
                    <ProductCard key={product.id} product={product} index={i} />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
