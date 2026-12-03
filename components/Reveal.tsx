"use client";
import { motion, useReducedMotion } from "framer-motion";
/** Slides content up slightly. Content stays visible without JavaScript. */
export function Reveal({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div initial={false} whileInView={reduce ? undefined : { y: [16, 0] }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.45 }}>
      {children}
    </motion.div>
  );
}
