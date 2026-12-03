import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** `li` quando o item revelado está direto dentro de `ul`/`ol`. */
  as?: "div" | "li";
}

/** Entra com fade + leve subida ao aparecer na tela. Com movimento reduzido, aparece direto. */
export const Reveal = ({ children, className, delay = 0, as = "div" }: RevealProps) => {
  const reduceMotion = useReducedMotion();
  const Component = as === "li" ? motion.li : motion.div;
  return (
    <Component
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-64px" }}
      transition={{ duration: 0.5, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      {children}
    </Component>
  );
};
