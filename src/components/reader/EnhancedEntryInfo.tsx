import { motion } from "framer-motion";
import { Calendar, Clock, BarChart3, BookOpen } from "lucide-react";
import type { DiaryEntry } from "../../types/diary";
import { MOOD_EMOJIS } from "../../types/diary";

interface EnhancedEntryInfoProps {
  entry: DiaryEntry;
}

export function EnhancedEntryInfo({ entry }: EnhancedEntryInfoProps) {
  const date = new Date(entry.createdAt);
  const contentText = entry.content.replace(/<[^>]*>/g, "");
  const wordCount = contentText.split(/\s+/).filter(Boolean).length;
  const readTime = Math.max(1, Math.ceil(wordCount / 200));
  const moodEmoji = MOOD_EMOJIS[entry.mood || ""] || "";

  const infoItems = [
    {
      icon: Calendar,
      label: "Date",
      value: date.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
      }),
    },
    {
      icon: Clock,
      label: "Time",
      value: date.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    },
    {
      icon: BookOpen,
      label: "Words",
      value: `${wordCount} words`,
    },
    {
      icon: BarChart3,
      label: "Read Time",
      value: `${readTime} min read`,
    },
  ];

  return (
    <div className="space-y-4">
      {/* Title and Mood */}
      <motion.div
        className="space-y-2"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex items-start gap-3">
          {moodEmoji && (
            <motion.span
              className="text-4xl"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", damping: 15 }}
            >
              {moodEmoji}
            </motion.span>
          )}
          <div className="flex-1 min-w-0">
            <h2 className="text-2xl font-bold text-white break-words">
              {entry.title || "Untitled Entry"}
            </h2>
            {entry.mood && (
              <p className="text-sm text-purple-400/70 mt-1 capitalize">
                Mood: <span className="text-purple-400">{entry.mood}</span>
              </p>
            )}
          </div>
        </div>
      </motion.div>

      {/* Info Grid */}
      <div className="grid grid-cols-2 gap-3">
        {infoItems.map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.label}
              className="p-3 rounded-lg bg-white/5 border border-white/10 hover:border-purple-400/30 transition-colors"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              whileHover={{
                y: -2,
                boxShadow: "0 8px 16px rgba(192, 132, 252, 0.1)",
              }}
            >
              <div className="flex items-center gap-2 mb-1">
                <Icon className="w-4 h-4 text-purple-400/60" />
                <span className="text-xs text-gray-500 uppercase tracking-wider">
                  {item.label}
                </span>
              </div>
              <p className="text-sm font-medium text-white">{item.value}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Tags (if available) */}
      {entry.tags && entry.tags.length > 0 && (
        <motion.div
          className="pt-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">
            Tags
          </p>
          <div className="flex flex-wrap gap-2">
            {entry.tags.map((tag, idx) => (
              <motion.span
                key={tag}
                className="px-2 py-1 rounded-full bg-purple-500/10 border border-purple-400/30 text-xs text-purple-300"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.05 }}
              >
                #{tag}
              </motion.span>
            ))}
          </div>
        </motion.div>
      )}

      {/* Preview */}
      {contentText && (
        <motion.div
          className="pt-4 border-t border-white/10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.25 }}
        >
          <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">
            Preview
          </p>
          <p className="text-sm text-gray-300 line-clamp-3 leading-relaxed">
            {contentText.slice(0, 150)}
            {contentText.length > 150 ? "..." : ""}
          </p>
        </motion.div>
      )}
    </div>
  );
}
