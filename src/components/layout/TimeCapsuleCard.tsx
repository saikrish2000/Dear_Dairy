import { motion } from "framer-motion";
import { Clock, Gift, Lock } from "lucide-react";
import { Badge } from "../ui/Badge";

interface TimeCapsuleCardProps {
  title: string;
  unlockDate: string;
  message: string;
  locked?: boolean;
  className?: string;
}

export function TimeCapsuleCard({
  title,
  unlockDate,
  message,
  locked = true,
  className = "",
}: TimeCapsuleCardProps) {
  return (
    <motion.div
      className={`relative rounded-3xl border border-white/10 bg-[#111122] shadow-2xl p-6 overflow-hidden ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, boxShadow: "0 20px 40px rgba(0,0,0,0.3)" }}
      transition={{ type: "spring", damping: 20 }}
    >
      {/* Ambient glow */}
      <div className="absolute -top-20 -right-20 w-40 h-40 bg-purple-500/5 rounded-full blur-[60px] pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <motion.div
            className="w-10 h-10 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center"
            animate={locked ? { rotate: [0, -5, 5, -5, 0] } : {}}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            {locked ? (
              <Lock className="w-5 h-5 text-purple-400" strokeWidth={1.8} />
            ) : (
              <Gift className="w-5 h-5 text-gold" strokeWidth={1.8} />
            )}
          </motion.div>
          <div>
            <h4 className="text-sm font-medium text-white">{title}</h4>
            <Badge variant={locked ? "locked" : "capsule"} />
          </div>
        </div>
      </div>

      {/* Message preview */}
      <p className="relative z-10 text-xs text-gray-500 mb-4 line-clamp-2">
        {locked ? "🔒 This memory is sealed until the unlock date" : message}
      </p>

      {/* Unlock date */}
      <div className="relative z-10 flex items-center gap-2 text-[10px] text-gray-600">
        <Clock className="w-3 h-3" strokeWidth={1.8} />
        <span>Unlocks: {unlockDate}</span>
      </div>

      {/* Action button */}
      <motion.button
        className={`relative z-10 mt-4 w-full py-2 rounded-xl text-xs font-medium transition-all ${
          locked
            ? "bg-purple-500/10 text-purple-300 border border-purple-500/20 hover:bg-purple-500/20"
            : "bg-gold/10 text-gold border border-gold/20 hover:bg-gold/20"
        }`}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        {locked ? "🔒 Locked" : "🎁 Open Capsule"}
      </motion.button>

      {/* Lock overlay for visual effect */}
      {locked && (
        <div className="absolute inset-0 bg-gradient-to-t from-[#111122]/80 via-transparent to-transparent pointer-events-none" />
      )}
    </motion.div>
  );
}
