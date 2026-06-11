import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface GradientTextProps {
  children: ReactNode;
  className?: string;
  animate?: boolean;
}

export function GradientText({
  children,
  className = "",
  animate = false,
}: GradientTextProps) {
  return (
    <motion.span
      className={`bg-linear-to-r from-purple-400 via-purple-400 to-purple-400 bg-clip-text text-transparent ${className}`}
      animate={
        animate
          ? {
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }
          : {}
      }
      transition={
        animate
          ? {
              duration: 3,
              repeat: Infinity,
              ease: "linear",
            }
          : {}
      }
      style={{
        backgroundSize: animate ? "200% 200%" : "auto",
      }}
    >
      {children}
    </motion.span>
  );
}

export function GlowingText({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={`relative inline-block ${className}`}
      whileHover={{
        textShadow: [
          "0 0 20px rgba(168, 85, 247, 0.5)",
          "0 0 40px rgba(147, 51, 234, 0.6)",
        ],
      }}
      transition={{
        duration: 0.3,
      }}
    >
      {children}
    </motion.div>
  );
}
