import { motion } from "framer-motion";

export function AnimatedGradientBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Animated gradient mesh */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background: [
            "linear-gradient(45deg, rgba(244, 63, 94, 0.1) 0%, rgba(236, 72, 153, 0.05) 50%, transparent 100%)",
            "linear-gradient(135deg, rgba(236, 72, 153, 0.1) 0%, rgba(244, 63, 94, 0.05) 50%, transparent 100%)",
            "linear-gradient(225deg, transparent 0%, rgba(244, 63, 94, 0.05) 50%, rgba(236, 72, 153, 0.1) 100%)",
            "linear-gradient(315deg, rgba(244, 63, 94, 0.08) 0%, transparent 50%, rgba(236, 72, 153, 0.08) 100%)",
            "linear-gradient(45deg, rgba(244, 63, 94, 0.1) 0%, rgba(236, 72, 153, 0.05) 50%, transparent 100%)",
          ],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-midnight/50 pointer-events-none" />
    </div>
  );
}
