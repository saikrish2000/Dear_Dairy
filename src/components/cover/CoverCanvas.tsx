import { motion } from "framer-motion";
import type { DiaryCover, Decoration, Keychain } from "../../types/diary";
import { COVER_BACKGROUNDS } from "../../types/keychain";

interface CoverCanvasProps {
  cover: DiaryCover;
  size?: "sm" | "md" | "lg";
}

const FONT_STYLES: Record<string, string> = {
  serif: "font-serif",
  sans: "font-sans",
  mono: "font-mono",
  cursive: "font-cursive",
  fantasy: "font-serif",
};

const ANIMATIONS: Record<string, string> = {
  swing: "animate-swing",
  bounce: "animate-bounce-soft",
  wiggle: "animate-swing",
  sparkle: "animate-sparkle",
  pulse: "animate-pulse-glow",
  none: "",
};

export function CoverCanvas({ cover, size = "md" }: CoverCanvasProps) {
  const bg =
    COVER_BACKGROUNDS.find((b) => b.id === cover.background) ||
    COVER_BACKGROUNDS[0];
  const sizes = { sm: "w-32 h-44", md: "w-64 h-88", lg: "w-80 h-112" };

  return (
    <motion.div
      className={`relative ${sizes[size]} rounded-lg overflow-hidden shadow-2xl cursor-pointer`}
      whileHover={{ scale: 1.02, rotateY: -5 }}
      transition={{ type: "spring", damping: 15 }}
      style={{ perspective: "1000px", transformStyle: "preserve-3d" }}
    >
      {/* Cover background */}
      <div className={`absolute inset-0 ${bg.class}`}>
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.15'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Gold decorative frame */}
      <div className="absolute inset-2 border border-white/15 rounded-md pointer-events-none" />
      <div className="absolute inset-3 border border-white/5 rounded-md pointer-events-none" />

      {/* Decorations */}
      {cover.decorations.map((dec: Decoration) => (
        <motion.div
          key={dec.id}
          className="absolute pointer-events-none text-lg"
          style={{
            left: `${dec.position.x}%`,
            top: `${dec.position.y}%`,
            transform: `rotate(${dec.rotation}deg) scale(${dec.scale})`,
            zIndex: dec.zIndex,
          }}
        >
          {dec.content}
        </motion.div>
      ))}

      {/* Title */}
      <div
        className={`absolute ${FONT_STYLES[cover.titleFont] || "font-serif"}`}
        style={{
          left: `${cover.titlePosition.x}%`,
          top: `${cover.titlePosition.y}%`,
          transform: "translate(-50%, -50%)",
          fontSize: `${cover.titleSize}px`,
          fontWeight: cover.titleWeight,
          color: cover.titleColor,
          textShadow: "0 2px 8px rgba(0,0,0,0.3)",
          maxWidth: "80%",
          textAlign: "center",
          wordBreak: "break-word",
          lineHeight: 1.1,
        }}
      >
        {cover.title || "My Diary"}
      </div>

      {/* Keychains */}
      {cover.keychains.map((k: Keychain) => (
        <motion.div
          key={k.id}
          className={`absolute pointer-events-none text-xl ${ANIMATIONS[k.animation] || ""}`}
          style={{
            left: `${k.position.x}%`,
            top: `${k.position.y}%`,
            transform: `rotate(${k.rotation}deg) scale(${k.scale})`,
            zIndex: k.zIndex,
            transformOrigin: k.animation === "swing" ? "top center" : "center",
          }}
        >
          {k.emoji}
        </motion.div>
      ))}

      {/* Spine shadow */}
      <div className="absolute left-0 top-0 bottom-0 w-3 bg-gradient-to-r from-black/30 to-transparent pointer-events-none" />

      {/* Bottom gold edge */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-linear-to-r from-purple-400/40 via-purple-400/20 to-purple-400/40 pointer-events-none" />
    </motion.div>
  );
}
