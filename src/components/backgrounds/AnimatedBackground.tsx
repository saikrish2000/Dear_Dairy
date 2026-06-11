import { motion } from "framer-motion";

export function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Gradient blur orbs */}
      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full blur-[120px] bg-linear-to-r from-purple-500/20 to-purple-600/10"
        animate={{
          x: [0, 100, -50, 0],
          y: [0, -50, 100, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        style={{ top: "-10%", left: "10%" }}
      />

      <motion.div
        className="absolute w-[400px] h-[400px] rounded-full blur-[100px] bg-linear-to-r from-purple-500/10 to-transparent"
        animate={{
          x: [0, -80, 60, 0],
          y: [0, 80, -40, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
          delay: 2,
        }}
        style={{ bottom: "-5%", right: "5%" }}
      />

      <motion.div
        className="absolute w-[450px] h-[450px] rounded-full blur-[110px] bg-linear-to-r from-purple-500/15 to-purple-500/5"
        animate={{
          x: [0, 50, -100, 0],
          y: [0, 100, 50, 0],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
          delay: 4,
        }}
        style={{ top: "50%", left: "50%", transform: "translate(-50%, -50%)" }}
      />

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.02] pointer-events-none" />

      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-linear-to-t from-midnight via-transparent to-transparent opacity-40 pointer-events-none" />
    </div>
  );
}
