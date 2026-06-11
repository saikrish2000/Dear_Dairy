import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen animated-gradient flex flex-col items-center justify-center relative overflow-hidden px-6">
      {/* Decorative ambient orbs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-purple/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/3 w-[300px] h-[300px] bg-gold/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 text-center max-w-2xl mx-auto">
        {/* Logo icon */}
        <motion.div
          className="text-7xl mb-6"
          animate={{ y: [0, -12, 0] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        >
          <span className="inline-block filter drop-shadow-[0_0_20px_rgba(244,193,109,0.3)]">
            📔
          </span>
        </motion.div>

        {/* Title */}
        <motion.h1
          className="font-display text-6xl md:text-7xl lg:text-8xl text-purple-400 font-bold mb-4 tracking-wide"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 0.61, 0.36, 1] }}
        >
          MemoryVault
        </motion.h1>

        <motion.p
          className="font-heading text-2xl md:text-3xl text-gray-400 italic mb-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.2,
            ease: [0.22, 0.61, 0.36, 1],
          }}
        >
          Dear Diary
        </motion.p>

        {/* Tagline */}
        <motion.p
          className="text-gray-500 text-base md:text-lg leading-relaxed mb-10 max-w-lg mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          Your private sanctuary for thoughts, memories, and stories.{" "}
          <span className="text-gray-400">Encrypted. Local. Yours.</span>
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <Button
            variant="primary"
            size="lg"
            onClick={() => navigate("/auth")}
            className="min-w-[200px] text-base tracking-wide"
          >
            ✦ Enter Your Sanctuary
          </Button>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          className="flex items-center justify-center gap-6 mt-12 text-[11px] text-gray-600"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <span className="flex items-center gap-1.5">
            <span className="text-purple/60">✦</span> Zero-Knowledge
          </span>
          <span className="flex items-center gap-1.5">
            <span className="text-gold/40">✦</span> Local-First
          </span>
          <span className="flex items-center gap-1.5">
            <span className="text-gold/40">✦</span> Offline-Ready
          </span>
        </motion.div>
      </div>
    </div>
  );
}
