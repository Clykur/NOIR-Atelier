import { useRef } from "react";
import { Link } from "wouter";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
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

const values = [
  {
    number: "01",
    title: "Intentional Design",
    body: "Nothing is accidental. Every seam, every proportion, every button placement carries meaning. We ask 'why' before we ask 'how'.",
  },
  {
    number: "02",
    title: "Material Honesty",
    body: "We use what we say we use. 500gsm French terry. Japanese technical nylon. Portuguese cotton. No substitutes.",
  },
  {
    number: "03",
    title: "Deliberate Scarcity",
    body: "We produce fewer pieces, made better. Limited runs mean each garment is a considered acquisition, not an impulse.",
  },
  {
    number: "04",
    title: "Cultural Rootedness",
    body: "NOIR is shaped by the streets, galleries, and subcultures that create meaning. We don't appropriate culture — we come from it.",
  },
];

export default function About() {
  return (
    <div className="bg-background text-foreground min-h-screen">

      {/* Hero */}
      <section className="relative h-[70vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.pexels.com/photos/842811/pexels-photo-842811.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="NOIR Atelier"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        </div>
        <div className="relative z-10 container mx-auto px-6 md:px-12 pb-16 md:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          >
            <div className="w-12 h-px bg-primary mb-6" />
            <p className="text-xs uppercase tracking-[0.3em] text-primary mb-4">About</p>
            <h1 className="font-sans text-5xl md:text-6xl lg:text-7xl font-bold uppercase tracking-tight leading-tight">
              Built on
              <br />
              <span className="text-muted-foreground">silence.</span>
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Opening Statement */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-6 md:px-12">
          <AnimatedSection>
            <motion.div variants={fadeUp} className="max-w-3xl mx-auto text-center">
              <p className="text-xl md:text-2xl lg:text-3xl font-light text-foreground/90 leading-relaxed tracking-wide">
                "We started NOIR Atelier because we were tired of loud. Tired of logos screaming from across the room. Tired of fashion that performs for an audience instead of serving the wearer."
              </p>
              <div className="w-12 h-px bg-primary mx-auto mt-8" />
            </motion.div>
          </AnimatedSection>
        </div>
      </section>

      {/* Story */}
      <section className="py-12 md:py-20 border-t border-border/30">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <AnimatedSection>
              <motion.div variants={fadeUp} className="relative">
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src="https://images.pexels.com/photos/1639729/pexels-photo-1639729.jpeg?auto=compress&cs=tinysrgb&w=1200"
                    alt="Craft"
                    className="w-full h-full object-cover grayscale"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 w-32 h-32 border border-primary/20" />
              </motion.div>
            </AnimatedSection>

            <AnimatedSection>
              <motion.div variants={fadeUp}>
                <p className="text-xs uppercase tracking-[0.3em] text-primary mb-6">The Story</p>
                <h2 className="font-sans text-3xl md:text-4xl font-bold uppercase tracking-tight leading-tight mb-8">
                  Born from a
                  <br />
                  refusal to settle.
                </h2>
                <div className="space-y-5 text-muted-foreground leading-relaxed text-sm md:text-base">
                  <p>
                    NOIR Atelier was founded in 2019 by designers who had grown disillusioned with an industry that moved faster than it thought. We believed — and still believe — that the most powerful garment is the one that doesn't need to explain itself.
                  </p>
                  <p>
                    Every collection begins with a single question: what would someone who moves through the world with genuine confidence actually want to wear? Not what's trending. Not what's been validated by a marketing budget. What serves the person.
                  </p>
                  <p>
                    We work with a small network of manufacturers who share our obsession with craft. Relationships, not transactions. Standards, not shortcuts. The result is clothing that doesn't announce itself — it simply is.
                  </p>
                </div>
              </motion.div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 md:py-32 bg-card/30">
        <div className="container mx-auto px-6 md:px-12">
          <AnimatedSection>
            <motion.div variants={fadeUp} className="mb-14 md:mb-20">
              <p className="text-xs uppercase tracking-[0.3em] text-primary mb-3">What We Stand For</p>
              <h2 className="font-sans text-3xl md:text-4xl font-bold uppercase tracking-tight">Our principles.</h2>
            </motion.div>
          </AnimatedSection>

          <AnimatedSection>
            <motion.div variants={stagger} className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12">
              {values.map((v) => (
                <motion.div key={v.number} variants={fadeUp} className="flex gap-6 md:gap-8">
                  <div className="text-xs text-primary tracking-widest font-light pt-1 shrink-0 w-6">{v.number}</div>
                  <div>
                    <h3 className="font-sans font-bold uppercase tracking-wide text-sm md:text-base mb-3">{v.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{v.body}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatedSection>
        </div>
      </section>

      {/* Second Image Section */}
      <section className="relative h-[50vh] overflow-hidden flex items-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.pexels.com/photos/2584269/pexels-photo-2584269.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Detail"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-background/65" />
        </div>
        <AnimatedSection className="relative z-10 container mx-auto px-6 md:px-12">
          <motion.div variants={fadeUp} className="max-w-xl">
            <p className="text-lg md:text-2xl font-light text-foreground/80 leading-relaxed italic">
              "Minimal is not an aesthetic choice. It is a discipline."
            </p>
            <div className="w-8 h-px bg-primary mt-6" />
          </motion.div>
        </AnimatedSection>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 text-center">
        <AnimatedSection className="container mx-auto px-6 md:px-12">
          <motion.div variants={fadeUp}>
            <p className="text-xs uppercase tracking-[0.3em] text-primary mb-4">The Collection</p>
            <h2 className="font-sans text-3xl md:text-4xl font-bold uppercase tracking-tight mb-10">
              Wear the intention.
            </h2>
            <Link href="/shop">
              <motion.span
                className="inline-flex items-center gap-3 border border-foreground/20 px-8 py-4 text-sm uppercase tracking-widest hover:bg-foreground hover:text-background transition-all duration-300 cursor-pointer"
                whileHover={{ gap: "16px" }}
                whileTap={{ scale: 0.97 }}
              >
                Shop Now
                <ArrowRight className="w-4 h-4" />
              </motion.span>
            </Link>
          </motion.div>
        </AnimatedSection>
      </section>

      {/* Footer */}
      <footer className="py-10 md:py-14 border-t border-border/30">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <p className="font-sans text-lg font-bold tracking-[0.2em] uppercase mb-1">NOIR ATELIER</p>
              <p className="text-xs text-muted-foreground tracking-wider">Designed with intent. Worn with identity.</p>
            </div>
            <nav className="flex gap-6">
              <Link href="/shop"><span className="text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors cursor-pointer">Shop</span></Link>
              <Link href="/about"><span className="text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors cursor-pointer">About</span></Link>
            </nav>
          </div>
          <div className="mt-6 pt-6 border-t border-border/30">
            <p className="text-xs text-muted-foreground">&copy; {new Date().getFullYear()} NOIR Atelier. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
