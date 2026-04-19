import { useRef } from "react";
import { Link } from "wouter";
import { motion, useInView } from "framer-motion";
import { ArrowRight, ChevronDown, Diamond } from "lucide-react";
import { products } from "@/lib/data";
import { ProductCard } from "@/components/ProductCard";

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};
const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.9, ease: "easeOut" } },
};
const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14 } },
};

function AnimatedSection({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div ref={ref} initial="hidden" animate={inView ? "visible" : "hidden"} variants={stagger} className={className}>
      {children}
    </motion.div>
  );
}

const featuredProducts = products.filter(p => p.tag).slice(0, 4);
const newArrivals = products.filter(p => p.tag === "New").slice(0, 3);

const testimonials = [
  { quote: "The craftsmanship is extraordinary. Nothing I've worn comes close.", author: "Alexandre D.", title: "Paris" },
  { quote: "Feels like couture, moves like streetwear. A true rarity.", author: "Mina S.", title: "Tokyo" },
  { quote: "NOIR has permanently changed my relationship with clothing.", author: "James W.", title: "London" },
];

const Footer = () => (
  <footer className="py-14 md:py-20 border-t border-border/20">
    <div className="container mx-auto px-6 md:px-12">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-10">
        <div className="max-w-xs">
          <p className="font-sans text-xl font-bold tracking-[0.25em] uppercase mb-1">
            NOIR <span className="text-primary">✦</span> ATELIER
          </p>
          <p className="text-xs text-muted-foreground tracking-widest mt-2">Designed with intent. Worn with identity.</p>
        </div>
        <nav className="flex flex-wrap gap-8 md:gap-12">
          {[["Collection", "/shop"], ["Maison", "/about"]].map(([label, href]) => (
            <Link key={href} href={href}>
              <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-primary transition-colors cursor-pointer">{label}</span>
            </Link>
          ))}
        </nav>
      </div>
      <div className="mt-10 pt-8 border-t border-border/20 flex flex-col sm:flex-row justify-between gap-4">
        <p className="text-xs text-muted-foreground">&copy; {new Date().getFullYear()} NOIR Atelier. All rights reserved.</p>
        <p className="text-xs text-muted-foreground tracking-widest">PARIS · TOKYO · NEW YORK</p>
      </div>
    </div>
  </footer>
);

export default function Home() {
  return (
    <div className="bg-background text-foreground min-h-screen overflow-x-hidden">

      {/* HERO */}
      <section className="relative h-screen flex flex-col justify-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          <motion.img
            src="https://images.pexels.com/photos/3622608/pexels-photo-3622608.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="NOIR Atelier"
            className="w-full h-full object-cover object-top"
            initial={{ scale: 1.08 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
            style={{ filter: "brightness(0.42)" }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/85 via-background/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>

        {/* Vertical accent text */}
        <div className="absolute right-8 top-1/2 -translate-y-1/2 z-10 hidden lg:flex flex-col items-center gap-4">
          <div className="h-20 w-px bg-primary/40" />
          <p className="text-[10px] uppercase tracking-[0.4em] text-primary/70" style={{ writingMode: "vertical-rl" }}>
            SS 2025 Collection
          </p>
          <div className="h-20 w-px bg-primary/40" />
        </div>

        <div className="relative z-10 container mx-auto px-6 md:px-12 pb-20 md:pb-32">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <motion.div
                className="h-px bg-primary"
                initial={{ width: 0 }}
                animate={{ width: 40 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              />
              <span className="text-primary text-[10px] uppercase tracking-[0.4em]">Maison NOIR Atelier</span>
            </div>

            <div className="overflow-hidden mb-3">
              <motion.h1
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.45 }}
                className="font-serif text-6xl sm:text-7xl md:text-8xl lg:text-[9rem] font-light italic leading-none"
              >
                More than
              </motion.h1>
            </div>
            <div className="overflow-hidden mb-5">
              <motion.h1
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.6 }}
                className="font-sans text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight uppercase leading-none"
              >
                Clothing.
              </motion.h1>
            </div>
            <div className="overflow-hidden mb-10">
              <motion.p
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.75 }}
                className="font-serif text-2xl md:text-3xl italic text-primary/80"
              >
                A declaration.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1 }}
              className="flex flex-col sm:flex-row gap-4 items-start"
            >
              <Link href="/shop">
                <motion.span
                  className="inline-flex items-center gap-3 bg-primary text-primary-foreground px-8 py-4 text-xs uppercase tracking-[0.2em] cursor-pointer"
                  whileHover={{ gap: "18px", backgroundColor: "hsl(348 68% 38%)" }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.2 }}
                >
                  Explore Collection
                  <ArrowRight className="w-3.5 h-3.5" />
                </motion.span>
              </Link>
              <Link href="/about">
                <motion.span
                  className="inline-flex items-center gap-2 px-8 py-4 text-xs uppercase tracking-[0.2em] border border-foreground/20 cursor-pointer"
                  whileHover={{ borderColor: "hsl(348 68% 45%)", color: "hsl(348 68% 60%)" }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.2 }}
                >
                  Our Maison
                </motion.span>
              </Link>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.9, duration: 0.8 }}
        >
          <span className="text-[9px] uppercase tracking-[0.3em] text-muted-foreground">Scroll</span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
            <ChevronDown className="w-4 h-4 text-primary" />
          </motion.div>
        </motion.div>
      </section>

      {/* MARQUEE BAND */}
      <div className="bg-primary py-3 overflow-hidden">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          className="flex gap-12 whitespace-nowrap"
        >
          {Array.from({ length: 14 }).map((_, i) => (
            <span key={i} className="text-primary-foreground text-xs uppercase tracking-[0.3em] flex items-center gap-6">
              NOIR ATELIER <Diamond className="w-2.5 h-2.5 inline fill-primary-foreground" /> SS 2025 <Diamond className="w-2.5 h-2.5 inline fill-primary-foreground" /> Limited Edition
            </span>
          ))}
        </motion.div>
      </div>

      {/* PHILOSOPHY */}
      <section className="py-24 md:py-40">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <AnimatedSection className="relative order-1">
              <motion.div variants={fadeIn} className="relative">
                <div className="aspect-[3/4] overflow-hidden relative">
                  <motion.img
                    src="https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=1200"
                    alt="Philosophy"
                    className="w-full h-full object-cover"
                    style={{ filter: "contrast(1.08) brightness(0.85)" }}
                    whileHover={{ scale: 1.03, filter: "contrast(1.1) brightness(0.8)" }}
                    transition={{ duration: 0.7 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/25 via-transparent to-transparent pointer-events-none" />
                </div>
                <motion.div
                  className="absolute -right-4 md:-right-8 bottom-12 bg-primary px-5 py-3"
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="text-primary-foreground text-xs uppercase tracking-[0.3em]">Since 2019</p>
                </motion.div>
                <div className="absolute -bottom-5 -left-5 w-20 h-20 border border-primary/30" />
              </motion.div>
            </AnimatedSection>

            <AnimatedSection className="order-2">
              <motion.div variants={fadeUp}>
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-8 h-px bg-primary" />
                  <span className="text-primary text-[10px] uppercase tracking-[0.4em]">Our Philosophy</span>
                </div>
                <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl italic font-light leading-tight mb-6">
                  Intention
                  <br />
                  <span className="font-sans font-bold not-italic uppercase text-3xl md:text-4xl">over impulse.</span>
                </h2>
                <p className="text-muted-foreground leading-relaxed text-base md:text-lg mb-6 max-w-lg">
                  This is not fast fashion. Every piece is designed with intention — minimal, timeless, and built to last.
                  We create for those who understand that the most powerful statement is a quiet one.
                </p>
                <p className="text-muted-foreground leading-relaxed text-sm mb-10 max-w-lg border-l-2 border-primary/40 pl-4 italic">
                  "From first sketch to final stitch, we refuse to compromise."
                </p>
                <Link href="/about">
                  <motion.span
                    className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-foreground cursor-pointer group"
                    whileHover={{ gap: "16px" }}
                  >
                    Discover our story
                    <motion.span
                      animate={{}}
                      whileHover={{ x: 4 }}
                      className="text-primary"
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                    </motion.span>
                  </motion.span>
                </Link>
              </motion.div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* FEATURED COLLECTION */}
      <section className="py-16 md:py-24 border-t border-border/20">
        <div className="container mx-auto px-6 md:px-12">
          <AnimatedSection>
            <motion.div variants={fadeUp} className="flex items-end justify-between mb-14">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-px bg-primary" />
                  <span className="text-primary text-[10px] uppercase tracking-[0.4em]">Curated</span>
                </div>
                <h2 className="font-serif text-4xl md:text-5xl italic font-light">
                  The <span className="font-sans font-bold not-italic uppercase text-2xl md:text-3xl align-middle">Collection</span>
                </h2>
              </div>
              <Link href="/shop">
                <motion.span
                  className="hidden md:inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground cursor-pointer"
                  whileHover={{ color: "hsl(348 68% 55%)", gap: "12px" }}
                  transition={{ duration: 0.2 }}
                >
                  View All <ArrowRight className="w-3.5 h-3.5" />
                </motion.span>
              </Link>
            </motion.div>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10">
            {featuredProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} variant="featured" />
            ))}
          </div>

          <div className="mt-12 text-center md:hidden">
            <Link href="/shop">
              <motion.span
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] bg-primary text-primary-foreground px-6 py-3 cursor-pointer"
                whileTap={{ scale: 0.97 }}
              >
                View All <ArrowRight className="w-3.5 h-3.5" />
              </motion.span>
            </Link>
          </div>
        </div>
      </section>

      {/* FULL-BLEED RED EDITORIAL */}
      <section className="relative min-h-[75vh] overflow-hidden flex items-center">
        <div className="absolute inset-0">
          <motion.img
            src="https://images.pexels.com/photos/842811/pexels-photo-842811.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Editorial"
            className="w-full h-full object-cover"
            initial={{ scale: 1.05 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 1.2 }}
            style={{ filter: "brightness(0.3) saturate(0.6)" }}
          />
          <div className="absolute inset-0 bg-gradient-to-l from-primary/25 via-background/60 to-background/92" />
        </div>

        <AnimatedSection className="relative z-10 container mx-auto px-6 md:px-12">
          <motion.div variants={fadeUp} className="max-w-2xl">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-8 h-px bg-primary" />
              <span className="text-primary text-[10px] uppercase tracking-[0.4em]">The Atelier Standard</span>
            </div>
            <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl italic font-light leading-tight mb-8">
              Designed for
              <br />
              <span className="text-primary">the deliberate.</span>
            </h2>
            <p className="text-muted-foreground text-base md:text-lg mb-10 max-w-md leading-relaxed">
              Every season, fewer pieces. More intention. The opposite of everything fashion has become.
            </p>
            <Link href="/shop">
              <motion.span
                className="inline-flex items-center gap-3 bg-primary text-primary-foreground px-10 py-4 text-xs uppercase tracking-[0.25em] cursor-pointer"
                whileHover={{ gap: "20px", backgroundColor: "hsl(348 68% 38%)" }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.2 }}
              >
                Shop the Edit
                <ArrowRight className="w-3.5 h-3.5" />
              </motion.span>
            </Link>
          </motion.div>
        </AnimatedSection>
      </section>

      {/* NEW ARRIVALS */}
      {newArrivals.length > 0 && (
        <section className="py-20 md:py-28 border-t border-border/20">
          <div className="container mx-auto px-6 md:px-12">
            <AnimatedSection>
              <motion.div variants={fadeUp} className="flex items-end justify-between mb-14">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-px bg-primary" />
                    <span className="text-primary text-[10px] uppercase tracking-[0.4em]">Just Arrived</span>
                  </div>
                  <h2 className="font-serif text-4xl md:text-5xl italic font-light">
                    New <span className="font-sans font-bold not-italic uppercase text-2xl md:text-3xl align-middle">Arrivals</span>
                  </h2>
                </div>
                <Link href="/shop">
                  <motion.span
                    className="hidden md:inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground cursor-pointer"
                    whileHover={{ color: "hsl(348 68% 55%)", gap: "12px" }}
                    transition={{ duration: 0.2 }}
                  >
                    See All New <ArrowRight className="w-3.5 h-3.5" />
                  </motion.span>
                </Link>
              </motion.div>
            </AnimatedSection>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-10">
              {newArrivals.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* TESTIMONIALS */}
      <section className="py-24 md:py-36 bg-card/20 border-t border-border/20">
        <div className="container mx-auto px-6 md:px-12">
          <AnimatedSection>
            <motion.div variants={fadeUp} className="text-center mb-16 md:mb-20">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="w-8 h-px bg-primary" />
                <span className="text-primary text-[10px] uppercase tracking-[0.4em]">Voices</span>
                <div className="w-8 h-px bg-primary" />
              </div>
              <h2 className="font-serif text-4xl md:text-5xl italic font-light">Those who know.</h2>
            </motion.div>
          </AnimatedSection>

          <AnimatedSection>
            <motion.div variants={stagger} className="grid grid-cols-1 md:grid-cols-3 gap-0 divide-y md:divide-y-0 md:divide-x divide-border/30">
              {testimonials.map((t, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  className="text-center px-6 md:px-10 py-10 group"
                  whileHover={{ backgroundColor: "hsl(348 68% 45% / 0.04)" }}
                  transition={{ duration: 0.3 }}
                >
                  <motion.p
                    className="text-primary font-serif text-5xl italic leading-none mb-6"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                  >"</motion.p>
                  <p className="text-base md:text-lg font-light text-foreground/85 leading-relaxed mb-8 italic font-serif">{t.quote}</p>
                  <motion.div
                    className="w-6 h-px bg-primary mx-auto mb-4"
                    whileHover={{ width: 40 }}
                    transition={{ duration: 0.3 }}
                  />
                  <p className="text-xs uppercase tracking-[0.3em] text-foreground font-medium">{t.author}</p>
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground mt-1">{t.title}</p>
                </motion.div>
              ))}
            </motion.div>
          </AnimatedSection>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="relative overflow-hidden">
        <div className="bg-primary py-20 md:py-28">
          <div className="container mx-auto px-6 md:px-12 text-center">
            <AnimatedSection>
              <motion.div variants={fadeUp}>
                <p className="text-primary-foreground/70 text-[10px] uppercase tracking-[0.4em] mb-4">The Inner Circle</p>
                <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl italic font-light text-primary-foreground mb-3">
                  Join the circle.
                </h2>
                <p className="font-sans text-sm uppercase tracking-[0.2em] text-primary-foreground/70 mb-10">
                  Early access. Limited drops. No noise.
                </p>
                <form className="flex flex-col sm:flex-row gap-0 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="flex-1 bg-primary-foreground/10 border border-primary-foreground/30 px-5 py-4 text-sm text-primary-foreground placeholder:text-primary-foreground/40 focus:outline-none focus:border-primary-foreground/60 transition-colors"
                  />
                  <motion.button
                    type="submit"
                    className="bg-primary-foreground text-primary px-8 py-4 text-xs uppercase tracking-[0.25em] font-bold"
                    whileHover={{ backgroundColor: "hsl(30 10% 90%)" }}
                    whileTap={{ scale: 0.97 }}
                  >
                    Join
                  </motion.button>
                </form>
              </motion.div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
