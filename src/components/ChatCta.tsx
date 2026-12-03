import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

/** Balão que aponta para o EasyBot no canto da tela (só no desktop). */
export const ChatCTA = () => {
  const { t } = useLanguage();
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.2, duration: 0.5 }}
      className="pointer-events-none fixed bottom-24 right-5 z-40 hidden flex-col items-end md:flex"
      aria-hidden="true"
    >
      <div className="relative mb-2 mr-2 rounded-lg border border-primary/30 bg-card px-3 py-1.5 text-xs font-medium text-foreground shadow-card">
        {t("chatCta.label")}
        <div className="absolute -bottom-1 right-4 h-2 w-2 rotate-45 border-b border-r border-primary/30 bg-card" />
      </div>
      <motion.div
        animate={reduceMotion ? undefined : { y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        className="mb-3 mr-[1.1rem]"
      >
        <ArrowDown className="h-5 w-5 text-primary" strokeWidth={2.5} />
      </motion.div>
    </motion.div>
  );
};
