import { motion } from "framer-motion";
import type { DiaryEntry } from "../../types/diary";
import { MOOD_EMOJIS, PAPER_STYLES } from "../../types/diary";

interface EntryCardProps {
  entry: DiaryEntry;
  index: number;
  onClick: () => void;
  paperStyle?: string;
  isActive?: boolean;
}

export function EntryCard({
  entry,
  index,
  onClick,
  paperStyle = "lined",
  isActive,
}: EntryCardProps) {
  const date = new Date(entry.createdAt);
  const paperClass = PAPER_STYLES[paperStyle] || PAPER_STYLES.lined;
  const contentText = entry.content.replace(/<[^>]*>/g, "").slice(0, 200);
  const firstImage = entry.content.match(/<img[^>]+src=["']([^"']+)["']/)?.[1];
  const moodEmoji = MOOD_EMOJIS[entry.mood || ""] || "";
  const wordCount = entry.content
    .replace(/<[^>]*>/g, "")
    .split(/\s+/)
    .filter(Boolean).length;
  const readTime = Math.max(1, Math.ceil(wordCount / 200));

  return (
    <motion.div
      className={`relative rounded-xl overflow-hidden cursor-pointer group ${isActive ? "ring-2 ring-purple-400/50" : ""}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, type: "spring", damping: 20 }}
      onClick={onClick}
      whileHover={{ y: -4, boxShadow: "0 12px 24px rgba(192, 132, 252, 0.15)" }}
    >
      <div className={`${paperClass} dark:brightness-90 p-5 min-h-[140px]`}>
        {/* Paper edge shadow */}
        <div className="absolute inset-0 shadow-[inset_0_0_20px_rgba(0,0,0,0.08)] pointer-events-none" />

        <div className="relative z-10">
          {/* Header: Mood + Date/Time */}
          <div className="flex items-start justify-between mb-2">
            <div className="flex items-center gap-2">
              {moodEmoji && <span className="text-2xl">{moodEmoji}</span>}
              <div>
                <h3 className="text-gray-900 dark:text-white font-medium text-base leading-tight">
                  {entry.title || "Untitled"}
                </h3>
                <p className="text-gray-500 dark:text-gray-400 text-xs mt-0.5">
                  {date.toLocaleDateString("en-US", {
                    weekday: "short",
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 ml-3 shrink-0">
              <span className="text-[10px] text-gray-400 dark:text-gray-500 font-mono">
                {date.toLocaleTimeString("en-US", {
                  hour: "numeric",
                  minute: "2-digit",
                })}
              </span>
              {entry.stickers.length > 0 && (
                <span className="text-xs text-gray-400">
                  📎{entry.stickers.length}
                </span>
              )}
            </div>
          </div>

          {firstImage && (
            <div className="mb-2 rounded-lg overflow-hidden">
              <img
                src={firstImage}
                alt=""
                className="w-full h-24 object-cover"
                loading="lazy"
              />
            </div>
          )}

          <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed line-clamp-3">
            {contentText || "No content"}
          </p>

          {/* Footer: Tags + Read time */}
          <div className="flex items-center justify-between mt-3">
            <div className="flex items-center gap-1.5 min-w-0">
              {entry.tags && entry.tags.length > 0 && (
                <span className="px-2 py-0.5 bg-gray-100 dark:bg-white/10 rounded text-[10px] text-gray-500 dark:text-gray-400 truncate max-w-[100px]">
                  #{entry.tags[0]}
                </span>
              )}
              {entry.tags && entry.tags.length > 1 && (
                <span className="text-[10px] text-gray-400">
                  +{entry.tags.length - 1}
                </span>
              )}
            </div>
            <span className="text-[10px] text-gray-400 dark:text-gray-500 shrink-0">
              ~{readTime} min · {wordCount} words
            </span>
          </div>
        </div>

        {/* Stickers on card */}
        {entry.stickers.slice(0, 3).map((sticker) => (
          <div
            key={sticker.id}
            className="absolute pointer-events-none"
            style={{
              left: `${sticker.position.x}%`,
              top: `${sticker.position.y}%`,
              transform: `rotate(${sticker.rotation}deg) scale(${sticker.scale})`,
              zIndex: sticker.zIndex,
            }}
          >
            <span className="text-sm">{sticker.emoji}</span>
          </div>
        ))}
      </div>

      {/* Active indicator */}
      {isActive && (
        <motion.div
          layoutId="entry-selected"
          className="absolute left-0 top-0 bottom-0 w-1 bg-gold rounded-r"
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
        />
      )}

      {/* Hover indicator */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold/50"
        initial={{ scaleX: 0 }}
        whileHover={{ scaleX: 1 }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
}
