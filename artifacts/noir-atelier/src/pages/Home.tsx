import { useRef } from "react";
import { Link } from "wouter";
import { motion, useInView } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { products } from "@/lib/data";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

function AnimatedSection({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={stagger}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const testimonials = [
  { quote: "Quality is insane. The hoodie feels like it was made specifically for me.", author: "Marcus T." },
  { quote: "Feels premium the moment you wear it. Worth every cent.", author: "Selin K." },
  { quote: "NOIR has redefined what I expect from clothing. Nothing comes close.", author: "James W." },
];

const featuredProducts = products.slice(0, 4);

export default function Home() {
  return (
    <div className="bg-background text-foreground min-h-screen">

      {/* HERO */}
      <section className="relative h-screen flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="NOIR Atelier"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
          <div className="absolute inset-0 bg-background/20" />
        </div>

        <div className="relative z-10 container mx-auto px-6 md:px-12 pb-20 md:pb-28">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          >
            <div className="w-12 h-px bg-primary mb-8" />
            <h1 className="font-sans text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.95] uppercase mb-6 max-w-4xl">
              More than
              <br />
              clothing.
              <br />
              <span className="text-muted-foreground">A statement.</span>
            </h1>
            <p className="text-muted-foreground text-base md:text-lg tracking-wide mb-10 max-w-md">
              Crafted for those who move differently.
            </p>
            <Link href="/shop">
              <motion.span
                className="inline-flex items-center gap-3 border border-foreground/20 px-8 py-4 text-sm uppercase tracking-widest hover:bg-foreground hover:text-background transition-all duration-300 cursor-pointer"
                whileHover={{ gap: "16px" }}
                whileTap={{ scale: 0.97 }}
              >
                Explore Collection
                <ArrowRight className="w-4 h-4" />
              </motion.span>
            </Link>
          </motion.div>
        </div>

        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-muted-foreground"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}>
            <ChevronDown className="w-5 h-5" />
          </motion.div>
        </motion.div>
      </section>

      {/* BRAND PHILOSOPHY */}
      <section className="py-24 md:py-36">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
            <AnimatedSection className="relative order-2 lg:order-1">
              <motion.div variants={fadeUp} className="lg:pr-16">
                <p className="text-xs uppercase tracking-[0.3em] text-primary mb-6">Our Philosophy</p>
                <h2 className="font-sans text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight uppercase leading-tight mb-8">
                  Intention
                  <br />
                  over impulse.
                </h2>
                <p className="text-muted-foreground leading-relaxed text-base md:text-lg mb-8 max-w-lg">
                  This is not fast fashion. Every piece is designed with intention — minimal, timeless, and built to last.
                  We create for those who understand that the most powerful statement is a quiet one.
                </p>
                <p className="text-muted-foreground leading-relaxed text-base mb-10 max-w-lg">
                  Each garment passes through the hands of people who care deeply about craft. From first sketch to final stitch, we refuse to compromise.
                </p>
                <Link href="/about">
                  <span className="text-sm uppercase tracking-widest text-foreground border-b border-primary pb-0.5 hover:border-foreground transition-colors cursor-pointer">
                    Read our story
                  </span>
                </Link>
              </motion.div>
            </AnimatedSection>

            <AnimatedSection className="relative order-1 lg:order-2 mb-12 lg:mb-0">
              <motion.div variants={fadeUp} className="relative overflow-hidden">
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src="https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=1200"
                    alt="NOIR Atelier Philosophy"
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  />
                </div>
                <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-primary/10 border border-primary/30" />
              </motion.div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* FEATURED COLLECTION */}
      <section className="py-16 md:py-24 bg-card/30">
        <div className="container mx-auto px-6 md:px-12">
          <AnimatedSection>
            <motion.div variants={fadeUp} className="flex items-end justify-between mb-12 md:mb-16">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-primary mb-3">Featured</p>
                <h2 className="font-sans text-3xl md:text-4xl font-bold uppercase tracking-tight">The Collection</h2>
              </div>
              <Link href="/shop">
                <span className="hidden md:inline-flex items-center gap-2 text-sm uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                  View All
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            </motion.div>
          </AnimatedSection>

          <AnimatedSection>
            <motion.div variants={stagger} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {featuredProducts.map((product, i) => (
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
                        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                          <span className="inline-block bg-foreground text-background text-xs uppercase tracking-widest px-4 py-2 w-full text-center">
                            Quick View
                          </span>
                        </div>
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">{product.category}</p>
                        <h3 className="font-sans font-medium text-sm md:text-base tracking-wide mb-1">{product.name}</h3>
                        <p className="text-muted-foreground text-sm">${product.price}</p>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </AnimatedSection>

          <div className="mt-12 text-center md:hidden">
            <Link href="/shop">
              <span className="inline-flex items-center gap-2 text-sm uppercase tracking-widest border border-foreground/20 px-6 py-3 cursor-pointer hover:bg-foreground hover:text-background transition-all">
                View All
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* EDITORIAL BANNER */}
      <section className="relative h-[60vh] overflow-hidden flex items-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.pexels.com/photos/2220316/pexels-photo-2220316.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="NOIR Atelier"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-background/70" />
        </div>
        <AnimatedSection className="relative z-10 container mx-auto px-6 md:px-12">
          <motion.div variants={fadeUp} className="max-w-xl">
            <div className="w-8 h-px bg-primary mb-6" />
            <h2 className="font-sans text-3xl md:text-5xl font-bold uppercase tracking-tight leading-tight mb-6">
              Designed for
              <br />
              the deliberate.
            </h2>
            <Link href="/shop">
              <motion.span
                className="inline-flex items-center gap-3 bg-primary text-primary-foreground px-8 py-4 text-sm uppercase tracking-widest cursor-pointer"
                whileTap={{ scale: 0.97 }}
              >
                Shop Now
                <ArrowRight className="w-4 h-4" />
              </motion.span>
            </Link>
          </motion.div>
        </AnimatedSection>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 md:py-36">
        <div className="container mx-auto px-6 md:px-12">
          <AnimatedSection>
            <motion.div variants={fadeUp} className="text-center mb-16">
              <p className="text-xs uppercase tracking-[0.3em] text-primary mb-3">Voices</p>
              <h2 className="font-sans text-3xl md:text-4xl font-bold uppercase tracking-tight">What they say.</h2>
            </motion.div>
          </AnimatedSection>

          <AnimatedSection>
            <motion.div variants={stagger} className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
              {testimonials.map((t, i) => (
                <motion.div key={i} variants={fadeUp} className="text-center">
                  <div className="text-primary text-4xl mb-4 font-serif">"</div>
                  <p className="text-lg md:text-xl font-light text-foreground leading-relaxed mb-6">
                    {t.quote}
                  </p>
                  <div className="w-8 h-px bg-primary mx-auto mb-4" />
                  <p className="text-xs uppercase tracking-widest text-muted-foreground">{t.author}</p>
                </motion.div>
              ))}
            </motion.div>
          </AnimatedSection>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="py-20 md:py-28 bg-card/50 border-t border-b border-border/50">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <AnimatedSection>
            <motion.div variants={fadeUp}>
              <p className="text-xs uppercase tracking-[0.3em] text-primary mb-4">The Circle</p>
              <h2 className="font-sans text-3xl md:text-4xl font-bold uppercase tracking-tight mb-4">
                Join the circle.
              </h2>
              <p className="text-muted-foreground mb-10 text-sm uppercase tracking-widest">
                Early access. Limited drops. No noise.
              </p>
              <form className="flex flex-col sm:flex-row gap-0 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 bg-background border border-border/50 px-5 py-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors"
                />
                <motion.button
                  type="submit"
                  className="bg-primary text-primary-foreground px-8 py-3.5 text-xs uppercase tracking-widest hover:opacity-90 transition-opacity"
                  whileTap={{ scale: 0.97 }}
                >
                  Join
                </motion.button>
              </form>
            </motion.div>
          </AnimatedSection>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 md:py-14">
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
            <p className="text-xs text-muted-foreground tracking-wider">
              &copy; {new Date().getFullYear()} NOIR Atelier. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
