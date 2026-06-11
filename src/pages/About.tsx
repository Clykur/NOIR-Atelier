import { useRef } from "react";
import { Link } from "wouter";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { EASE_OUT_EXPO } from "@/lib/motion";

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE_OUT_EXPO } },
};
const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.9, ease: "easeOut" as const } },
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

const values = [
  { number: "I", title: "Intentional Design", body: "Nothing is accidental. Every seam, every proportion, every button placement carries meaning. We ask 'why' before we ask 'how'." },
  { number: "II", title: "Material Honesty", body: "We use what we say we use. 500gsm French terry. Japanese technical nylon. Portuguese cotton. No substitutes, no compromises." },
  { number: "III", title: "Deliberate Scarcity", body: "We produce fewer pieces, made better. Limited runs mean each garment is a considered acquisition — not an impulse." },
  { number: "IV", title: "Cultural Rootedness", body: "NOIR is shaped by the streets, galleries, and subcultures that create meaning. We don't appropriate culture — we come from it." },
];

const Footer = () => (
  <footer className="py-14 border-t border-border/20">
    <div className="container mx-auto px-6 md:px-12">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <p className="font-sans text-lg font-bold tracking-[0.25em] uppercase mb-1">
            NOIR <span className="text-primary">✦</span> ATELIER
          </p>
          <p className="text-xs text-muted-foreground tracking-widest mt-1">Designed with intent. Worn with identity.</p>
        </div>
        <nav className="flex gap-8">
          <Link href="/shop"><span className="text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-primary transition-colors cursor-pointer">Collection</span></Link>
          <Link href="/about"><span className="text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-primary transition-colors cursor-pointer">Maison</span></Link>
        </nav>
      </div>
      <div className="mt-8 pt-6 border-t border-border/20 flex flex-col sm:flex-row justify-between gap-4">
        <p className="text-xs text-muted-foreground">&copy; {new Date().getFullYear()} NOIR Atelier. All rights reserved.</p>
        <p className="text-xs text-muted-foreground tracking-widest">PARIS · TOKYO · NEW YORK</p>
      </div>
    </div>
  </footer>
);

export default function About() {
  return (
    <div className="bg-background text-foreground min-h-screen overflow-x-hidden">

      {/* HERO */}
      <section className="relative h-[85vh] flex flex-col justify-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.pexels.com/photos/842811/pexels-photo-842811.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="NOIR Atelier Maison"
            className="w-full h-full object-cover object-center"
            style={{ filter: "brightness(0.3) saturate(0.7)" }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
          {/* Red accent on right */}
          <div className="absolute right-0 top-0 bottom-0 w-1 bg-primary" />
        </div>

        <div className="relative z-10 container mx-auto px-6 md:px-12 pb-20 md:pb-28">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-8 h-px bg-primary" />
              <span className="text-primary text-[10px] uppercase tracking-[0.4em]">La Maison</span>
            </div>
            <h1 className="font-serif text-6xl sm:text-7xl md:text-8xl font-light italic leading-none mb-5">
              Built on
            </h1>
            <h1 className="font-sans text-4xl sm:text-5xl md:text-6xl font-bold uppercase tracking-tight leading-none text-primary">
              silence.
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Opening Statement */}
      <section className="py-24 md:py-36">
        <div className="container mx-auto px-6 md:px-12">
          <AnimatedSection>
            <motion.div variants={fadeUp} className="max-w-4xl mx-auto">
              <div className="w-1 h-16 bg-primary mb-10 mx-auto" />
              <p className="font-serif text-2xl md:text-3xl lg:text-4xl font-light italic text-foreground/85 leading-relaxed text-center">
                "We started NOIR Atelier because we were tired of loud. Tired of logos screaming from across the room. Tired of fashion that performs for an audience instead of serving the wearer."
              </p>
            </motion.div>
          </AnimatedSection>
        </div>
      </section>

      {/* Story — Split Grid */}
      <section className="py-10 md:py-16 border-t border-border/20">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <AnimatedSection>
              <motion.div variants={fadeIn} className="relative">
                <div className="aspect-[3/4] overflow-hidden relative">
                  <img
                    src="https://images.pexels.com/photos/1639729/pexels-photo-1639729.jpeg?auto=compress&cs=tinysrgb&w=1200"
                    alt="Craft"
                    className="w-full h-full object-cover"
                    style={{ filter: "brightness(0.75) contrast(1.1)" }}
                  />
                  {/* Red tint overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/15 to-transparent mix-blend-multiply" />
                </div>
                <div className="absolute -bottom-5 -right-5 w-24 h-24 border border-primary/30" />
              </motion.div>
            </AnimatedSection>

            <AnimatedSection>
              <motion.div variants={fadeUp}>
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-8 h-px bg-primary" />
                  <span className="text-primary text-[10px] uppercase tracking-[0.4em]">The Story</span>
                </div>
                <h2 className="font-serif text-4xl md:text-5xl italic font-light leading-tight mb-3">
                  Born from a
                </h2>
                <h2 className="font-sans text-2xl md:text-3xl font-bold uppercase tracking-tight mb-8">
                  refusal to settle.
                </h2>
                <div className="space-y-5 text-muted-foreground leading-relaxed text-sm md:text-base">
                  <p>NOIR Atelier was founded in 2019 by designers who had grown disillusioned with an industry that moved faster than it thought. We believed — and still believe — that the most powerful garment is the one that doesn't need to explain itself.</p>
                  <p>Every collection begins with a single question: what would someone who moves through the world with genuine confidence actually want to wear? Not what's trending. Not what's been validated by a marketing budget.</p>
                  <p className="border-l-2 border-primary/50 pl-4 italic text-foreground/70">
                    "We work with a small network of manufacturers who share our obsession with craft. Relationships, not transactions."
                  </p>
                </div>
              </motion.div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Values — Dark Block */}
      <section className="py-24 md:py-36 mt-10 relative overflow-hidden">
        <div className="absolute inset-0 bg-card/40" />
        {/* Red line accent */}
        <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-transparent via-primary/50 to-transparent" />

        <div className="relative container mx-auto px-6 md:px-12">
          <AnimatedSection>
            <motion.div variants={fadeUp} className="mb-16 md:mb-20">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-px bg-primary" />
                <span className="text-primary text-[10px] uppercase tracking-[0.4em]">What We Stand For</span>
              </div>
              <h2 className="font-serif text-4xl md:text-5xl italic font-light">Our <span className="font-sans font-bold not-italic uppercase text-2xl md:text-3xl align-baseline">Principles</span></h2>
            </motion.div>
          </AnimatedSection>

          <AnimatedSection>
            <motion.div variants={stagger} className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-x-16 md:gap-y-12">
              {values.map((v) => (
                <motion.div key={v.number} variants={fadeUp} className="flex gap-6 md:gap-8">
                  <div className="text-primary font-serif text-2xl italic font-light pt-0.5 shrink-0 w-8">{v.number}</div>
                  <div>
                    <div className="w-6 h-px bg-primary/40 mb-3" />
                    <h3 className="font-sans font-bold uppercase text-xs tracking-[0.25em] mb-3">{v.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{v.body}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatedSection>
        </div>
      </section>

      {/* Pull Quote */}
      <section className="relative h-[45vh] overflow-hidden flex items-center">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/2220316/pexels-photo-2220316.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Detail"
            className="w-full h-full object-cover"
            style={{ filter: "brightness(0.2) saturate(0.4)" }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/80 to-background/40" />
        </div>
        <AnimatedSection className="relative z-10 container mx-auto px-6 md:px-12">
          <motion.div variants={fadeUp}>
            <div className="w-0.5 h-12 bg-primary mb-6" />
            <p className="font-serif text-2xl md:text-3xl lg:text-4xl italic font-light text-foreground/80 max-w-xl leading-relaxed">
              "Minimal is not an aesthetic choice. It is a discipline."
            </p>
          </motion.div>
        </AnimatedSection>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-32 text-center">
        <AnimatedSection className="container mx-auto px-6 md:px-12">
          <motion.div variants={fadeUp}>
            <div className="flex items-center justify-center gap-3 mb-5">
              <div className="w-8 h-px bg-primary" />
              <span className="text-primary text-[10px] uppercase tracking-[0.4em]">The Collection</span>
              <div className="w-8 h-px bg-primary" />
            </div>
            <h2 className="font-serif text-4xl md:text-5xl italic font-light mb-12">
              Wear the intention.
            </h2>
            <Link href="/shop">
              <motion.span
                className="inline-flex items-center gap-3 bg-primary text-primary-foreground px-10 py-4 text-xs uppercase tracking-[0.25em] cursor-pointer hover:bg-primary/90 transition-colors"
                whileHover={{ gap: "16px" }}
                whileTap={{ scale: 0.97 }}
              >
                Shop Now
                <ArrowRight className="w-3.5 h-3.5" />
              </motion.span>
            </Link>
          </motion.div>
        </AnimatedSection>
      </section>

      <Footer />
    </div>
  );
}
