import { motion } from "framer-motion";
import { type ReactNode } from "react";

interface EnhancedCardProps {
  children: ReactNode;
  className?: string;
  glowing?: boolean;
  animated?: boolean;
}

export function EnhancedCard({
  children,
  className = "",
  glowing = false,
  animated = true,
}: EnhancedCardProps) {
  return (
    <motion.div
      className={`relative rounded-3xl overflow-hidden backdrop-blur-xl bg-[#111122] border border-white/10 shadow-2xl ${className}`}
      initial={animated ? { opacity: 0, y: 20 } : {}}
      animate={animated ? { opacity: 1, y: 0 } : {}}
      transition={
        animated ? { type: "spring", damping: 20, stiffness: 150 } : {}
      }
      whileHover={
        animated
          ? {
              y: -4,
              boxShadow: `0 20px 40px rgba(124, 58, 237, ${glowing ? 0.3 : 0.15})`,
            }
          : {}
      }
    >
      {/* Animated gradient border */}
      {glowing && (
        <motion.div
          className="absolute inset-0 rounded-3xl bg-linear-to-r from-purple-500/20 to-gold/20 opacity-0 group-hover:opacity-100 transition-opacity"
          animate={{
            boxShadow: [
              "0 0 20px rgba(124, 58, 237, 0.3)",
              "0 0 40px rgba(192, 132, 252, 0.5)",
              "0 0 20px rgba(124, 58, 237, 0.3)",
            ],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
          }}
        />
      )}

      {/* Shine effect on hover */}
      <motion.div
        className="absolute inset-0 bg-linear-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 pointer-events-none"
        initial={{ x: "-100%" }}
        whileHover={{ x: "100%" }}
        transition={{ duration: 0.8 }}
      />

      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}

export function PulsatingCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={`relative rounded-2xl overflow-hidden bg-[#111122] border border-white/10 shadow-2xl ${className}`}
      animate={{
        boxShadow: [
          "0 0 20px rgba(124, 58, 237, 0.2)",
          "0 0 40px rgba(124, 58, 237, 0.4)",
          "0 0 20px rgba(124, 58, 237, 0.2)",
        ],
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      {children}
    </motion.div>
  );
}
