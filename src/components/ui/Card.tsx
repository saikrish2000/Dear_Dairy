import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  glow?: boolean;
  hover?: boolean;
}

export function Card({ children, className = "", glow = false, hover = true }: CardProps) {
  return (
    <motion.div
      className={`rounded-3xl border border-white/10 bg-[#111122] shadow-2xl p-6 ${glow ? "shadow-purple-500/10" : ""} ${hover ? "transition-all duration-300" : ""} ${className}`}
      whileHover={hover ? { y: -2, boxShadow: "0 20px 40px rgba(0,0,0,0.3)" } : {}}
      transition={{ type: "spring", damping: 20, stiffness: 200 }}
    >
      {children}
    </motion.div>
  );
}
