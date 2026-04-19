import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
      <div className="text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-xs uppercase tracking-[0.3em] text-primary mb-4">404</p>
          <h1 className="font-sans text-5xl md:text-6xl font-bold uppercase tracking-tight mb-4">
            Not Found.
          </h1>
          <p className="text-muted-foreground text-sm tracking-wide mb-10">
            This page doesn't exist.
          </p>
          <Link href="/">
            <motion.span
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest border-b border-primary pb-px cursor-pointer hover:text-muted-foreground transition-colors"
              whileHover={{ gap: "10px" }}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Return Home
            </motion.span>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
