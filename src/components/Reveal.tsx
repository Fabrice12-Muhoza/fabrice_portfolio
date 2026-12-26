"use client";
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

/** Gentle slide-in. Content stays visible without JavaScript. */
export default function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const reduce = useReducedMotion();
  return <motion.div initial={false} whileInView={reduce ? undefined : { y: [14, 0] }} viewport={{ once: true }} transition={{ duration: .5, delay }} className="h-full">{children}</motion.div>;
}
