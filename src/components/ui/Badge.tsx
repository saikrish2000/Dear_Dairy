import { motion } from "framer-motion";

type BadgeVariant = "new" | "favorite" | "locked" | "capsule" | "important";

interface BadgeProps {
  variant?: BadgeVariant;
  label?: string;
  className?: string;
}

const VARIANT_CONFIG: Record<BadgeVariant, { icon: string; bg: string; text: string }> = {
  new: {
    icon: "✨",
    bg: "bg-gold/10 border-gold/20",
    text: "text-gold",
  },
  favorite: {
    icon: "⭐",
    bg: "bg-amber-500/10 border-amber-500/20",
    text: "text-amber-400",
  },
  locked: {
    icon: "🔒",
    bg: "bg-purple-500/10 border-purple-500/20",
    text: "text-purple-300",
  },
  capsule: {
    icon: "🎁",
    bg: "bg-rose-500/10 border-rose-500/20",
    text: "text-rose-300",
  },
  important: {
    icon: "❗",
    bg: "bg-red-500/10 border-red-500/20",
    text: "text-red-400",
  },
};

const DEFAULT_LABELS: Record<BadgeVariant, string> = {
  new: "New",
  favorite: "Favorite",
  locked: "Locked",
  capsule: "Time Capsule",
  important: "Important",
};

export function Badge({ variant = "new", label, className = "" }: BadgeProps) {
  const config = VARIANT_CONFIG[variant];
  const displayLabel = label || DEFAULT_LABELS[variant];

  return (
    <motion.span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-[10px] font-medium ${config.bg} ${config.text} ${className}`}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.05 }}
    >
      <span className="text-[10px]">{config.icon}</span>
      {displayLabel}
    </motion.span>
  );
}
