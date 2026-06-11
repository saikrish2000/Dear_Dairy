import { motion } from "framer-motion";
import { BookOpen, ArrowLeft, Plus, Palette } from "lucide-react";
import { Button } from "../ui/button";

interface EnhancedDiaryHeaderProps {
  diaryTitle: string;
  entryCount: number;
  onBack: () => void;
  onTogglePanel: () => void;
  onCustomize: () => void;
  onNewEntry: () => void;
}

export function EnhancedDiaryHeader({
  diaryTitle,
  entryCount,
  onBack,
  onTogglePanel,
  onCustomize,
  onNewEntry,
}: EnhancedDiaryHeaderProps) {
  return (
    <motion.div
      className="relative border-b border-white/10 bg-gradient-to-r from-midnight via-midnight to-purple-800/10 backdrop-blur-xl"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Animated background gradient */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -inset-full bg-gradient-to-r from-purple-500/0 via-purple-500/5 to-purple-500/0"
          animate={{ x: ["0%", "100%"] }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <div className="relative z-10 px-4 md:px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Left: Back button and title */}
          <div className="flex items-center gap-4 flex-1 min-w-0">
            <motion.button
              onClick={onBack}
              className="flex items-center gap-2 text-gray-400 hover:text-purple-300 transition-colors flex-shrink-0"
              whileHover={{ x: -3 }}
              whileTap={{ scale: 0.95 }}
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="hidden sm:inline text-sm">Bookshelf</span>
            </motion.button>

            {/* Divider */}
            <div className="h-6 w-px bg-white/10 hidden sm:block" />

            {/* Title */}
            <motion.div
              className="flex-1 min-w-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-purple-400 flex-shrink-0" />
                <h1 className="text-xl md:text-2xl font-bold text-white truncate">
                  {diaryTitle}
                </h1>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                {entryCount} {entryCount === 1 ? "entry" : "entries"}
              </p>
            </motion.div>
          </div>

          {/* Right: Action buttons */}
          <motion.div
            className="flex items-center gap-2 ml-4"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Button
              variant="ghost"
              size="sm"
              onClick={onTogglePanel}
              className="hidden lg:flex items-center gap-2 text-purple-400 hover:bg-purple-500/10"
              title="Toggle side panel"
            >
              <Palette className="w-4 h-4" />
            </Button>

            <Button
              variant="ghost"
              size="sm"
              onClick={onCustomize}
              className="hidden md:flex items-center gap-2 text-purple-400 hover:bg-purple-500/10"
              title="Customize cover"
            >
              <Palette className="w-4 h-4" />
              <span className="text-xs">Cover</span>
            </Button>

            <Button
              variant="primary"
              size="sm"
              onClick={onNewEntry}
              className="flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline text-xs">New</span>
            </Button>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
