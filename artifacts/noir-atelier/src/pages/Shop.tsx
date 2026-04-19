import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { SlidersHorizontal, X, ArrowRight, ChevronDown } from "lucide-react";
import { products, Product } from "@/lib/data";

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
  const [priceMax, setPriceMax] = useState(500);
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
    setPriceMax(500);
    setSortBy("default");
  };

  const hasActiveFilters = selectedCategory !== "All" || selectedSize !== null || priceMax < 500 || sortBy !== "default";

  const filterKey = `${selectedCategory}-${selectedSize}-${priceMax}-${sortBy}`;

  return (
    <div className="bg-background text-foreground min-h-screen">

      {/* Page Header */}
      <section className="relative pt-28 pb-10 border-b border-border/30 overflow-hidden">
        {/* Red side accent */}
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
              <div>
                <h1 className="font-serif text-5xl md:text-6xl italic font-light leading-tight">
                  The <span className="font-sans font-bold not-italic uppercase text-3xl md:text-4xl align-baseline">Collection</span>
                </h1>
              </div>
              <div className="flex items-center gap-6">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={filtered.length}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-sm text-muted-foreground"
                  >
                    {filtered.length} {filtered.length === 1 ? "piece" : "pieces"}
                  </motion.p>
                </AnimatePresence>
                {/* Sort Dropdown */}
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
            <button
              onClick={() => setFiltersOpen(!filtersOpen)}
              className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] border border-border/50 px-4 py-2.5 hover:border-primary/50 hover:text-primary transition-colors"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              {filtersOpen ? "Hide Filters" : "Filters"}
            </button>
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
                <div className="space-y-1">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`flex items-center gap-3 w-full text-left py-2 text-sm transition-all ${
                        selectedCategory === cat
                          ? "text-primary font-medium"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <motion.span
                        animate={{ width: selectedCategory === cat ? 16 : 0, opacity: selectedCategory === cat ? 1 : 0 }}
                        transition={{ duration: 0.3 }}
                        className="block h-px bg-primary overflow-hidden"
                      />
                      {cat}
                    </button>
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
                      className={`w-11 h-11 text-xs uppercase tracking-wider border transition-all ${
                        selectedSize === size
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border/50 text-muted-foreground hover:border-primary/40 hover:text-foreground"
                      }`}
                      whileTap={{ scale: 0.92 }}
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
                  <span className="text-sm text-primary font-medium">${priceMax}</span>
                </div>
                <input
                  type="range"
                  min="100"
                  max="500"
                  step="25"
                  value={priceMax}
                  onChange={(e) => setPriceMax(Number(e.target.value))}
                  className="w-full accent-primary cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-muted-foreground mt-2">
                  <span>$100</span>
                  <span>$500</span>
                </div>
              </div>

              {/* Clear — desktop */}
              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="hidden lg:flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-primary hover:text-foreground transition-colors"
                >
                  <X className="w-3.5 h-3.5" /> Clear filters
                </button>
              )}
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
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 md:gap-6"
                >
                  {filtered.map((product: Product, i) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <Link href={`/product/${product.id}`}>
                        <div className="group cursor-pointer">
                          <div className="relative overflow-hidden aspect-[2/3] mb-4 bg-card">
                            <img
                              src={product.image}
                              alt={product.name}
                              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                              style={{ filter: "brightness(0.9)" }}
                            />
                            {/* Red shimmer on hover */}
                            <div className="absolute inset-0 bg-gradient-to-t from-primary/25 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            {/* Tag */}
                            {product.tag && (
                              <div className="absolute top-3 left-3 bg-primary px-3 py-1">
                                <span className="text-primary-foreground text-[9px] uppercase tracking-[0.3em]">{product.tag}</span>
                              </div>
                            )}

                            {/* Hover overlay */}
                            <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-400 p-4">
                              <span className="block w-full text-center bg-foreground text-background text-[10px] uppercase tracking-[0.25em] py-3">
                                View Piece
                              </span>
                            </div>
                          </div>
                          <div className="flex items-start justify-between">
                            <div>
                              <p className="text-[10px] uppercase tracking-[0.3em] text-primary mb-1">{product.category}</p>
                              <h3 className="font-sans font-medium text-sm tracking-wide group-hover:text-primary/90 transition-colors">{product.name}</h3>
                            </div>
                            <span className="text-sm text-muted-foreground mt-1">${product.price}</span>
                          </div>
                        </div>
                      </Link>
                    </motion.div>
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
