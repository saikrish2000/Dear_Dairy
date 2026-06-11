import { motion, AnimatePresence } from "framer-motion";
import { Clock, BookOpen } from "lucide-react";
import type { DiaryEntry } from "../../types/diary";
import { MOOD_EMOJIS } from "../../types/diary";

interface EnhancedEntryListProps {
  entries: DiaryEntry[];
  activeEntry: DiaryEntry | null;
  onSelect: (entry: DiaryEntry) => void;
  onView: (entry: DiaryEntry) => void;
}

export function EnhancedEntryList({
  entries,
  activeEntry,
  onSelect,
  onView,
}: EnhancedEntryListProps) {
  if (entries.length === 0) {
    return (
      <motion.div
        className="flex flex-col items-center justify-center h-full p-8 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <motion.div
          className="text-5xl mb-4"
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          📖
        </motion.div>
        <p className="text-gray-500 text-sm">No entries yet</p>
      </motion.div>
    );
  }

  return (
    <div className="space-y-2 pr-2">
      <AnimatePresence mode="popLayout">
        {entries.map((entry, idx) => {
          const date = new Date(entry.createdAt);
          const isActive = activeEntry?.id === entry.id;
          const moodEmoji = MOOD_EMOJIS[entry.mood || ""] || "📝";
          const contentText = entry.content
            .replace(/<[^>]*>/g, "")
            .slice(0, 60);
          const wordCount = entry.content
            .replace(/<[^>]*>/g, "")
            .split(/\s+/)
            .filter(Boolean).length;

          return (
            <motion.div
              key={entry.id}
              layout
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ delay: idx * 0.04, type: "spring", damping: 20 }}
            >
              <motion.button
                onClick={() => onSelect(entry)}
                onDoubleClick={() => onView(entry)}
                className={`w-full text-left p-3 rounded-lg border transition-all ${
                  isActive
                    ? "border-purple-400/50 bg-purple-500/10"
                    : "border-white/10 bg-white/5 hover:border-purple-400/30 hover:bg-purple-500/5"
                }`}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="space-y-2">
                  {/* Header: Mood + Title */}
                  <div className="flex items-start gap-2">
                    <span className="text-lg flex-shrink-0">{moodEmoji}</span>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-white truncate text-sm">
                        {entry.title || "Untitled"}
                      </h4>
                      <p className="text-xs text-gray-500 mt-0.5">
                        {date.toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                        })}
                      </p>
                    </div>
                  </div>

                  {/* Preview */}
                  {contentText && (
                    <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">
                      {contentText}
                      {entry.content.length > 60 ? "..." : ""}
                    </p>
                  )}

                  {/* Footer: Stats */}
                  <div className="flex items-center gap-3 text-xs text-gray-500">
                    <div className="flex items-center gap-1">
                      <BookOpen className="w-3 h-3" />
                      {wordCount}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {date.toLocaleTimeString("en-US", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </div>
                  </div>
                </div>
              </motion.button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
