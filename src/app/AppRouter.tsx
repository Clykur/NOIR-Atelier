import { Suspense, useMemo } from "react";
import { useLocation } from "wouter";
import { AnimatePresence, motion } from "framer-motion";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { resolvePage } from "@/app/lazy-pages";
import { RouteFallback } from "@/app/RouteFallback";

const pageMotion = {
  initial: { opacity: 0, y: 8 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.28, ease: EASE_OUT_EXPO },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.12 },
  },
};

export function AppRouter() {
  const [location] = useLocation();
  const pathname = location.split("?")[0]?.split("#")[0] || "/";
  const Page = useMemo(() => resolvePage(location), [location]);

  return (
    <AnimatePresence mode="sync" initial={false}>
      <motion.main
        key={pathname}
        className="min-h-screen"
        variants={pageMotion}
        initial="initial"
        animate="animate"
        exit="exit"
      >
        <Suspense fallback={<RouteFallback />}>
          <Page />
        </Suspense>
      </motion.main>
    </AnimatePresence>
  );
}
