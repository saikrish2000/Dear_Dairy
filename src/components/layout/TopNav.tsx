import { motion } from "framer-motion";
import { Search, Bell, Sun, Moon } from "lucide-react";
import { useThemeStore } from "../../store/themeStore";
import { Button } from "../ui/button";

interface TopNavProps {
  onCreateDiary?: () => void;
}

export function TopNav({ onCreateDiary }: TopNavProps) {
  const { darkMode, toggleDarkMode } = useThemeStore();

  return (
    <motion.header
      className="sticky top-0 z-40 flex items-center justify-between px-6 py-3 border-b border-white/5 bg-midnight/80 backdrop-blur-2xl"
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", damping: 25, stiffness: 200 }}
    >
      {/* Left: Search */}
      <div className="relative flex-1 max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
        <input
          type="text"
          placeholder="Search memories..."
          className="w-full pl-10 pr-4 py-2 bg-white/[0.03] border border-white/[0.06] rounded-2xl text-sm text-white placeholder-gray-600 focus:outline-none focus:border-purple-500/40 focus:ring-2 focus:ring-purple-500/15 transition-all"
        />
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-3">
        {/* Dark mode toggle */}
        <motion.button
          onClick={toggleDarkMode}
          className="relative w-9 h-9 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center hover:bg-white/[0.06] transition-all"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <motion.div
            key={darkMode ? 'moon' : 'sun'}
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            transition={{ duration: 0.2 }}
          >
            {darkMode ? (
              <Moon className="w-4 h-4 text-purple-400" strokeWidth={1.8} />
            ) : (
              <Sun className="w-4 h-4 text-gold" strokeWidth={1.8} />
            )}
          </motion.div>
        </motion.button>

        {/* Notifications */}
        <motion.button
          className="relative w-9 h-9 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center hover:bg-white/[0.06] transition-all"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Bell className="w-4 h-4 text-gray-400" strokeWidth={1.8} />
          <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-purple-500 rounded-full text-[7px] font-bold text-white flex items-center justify-center">
            3
          </span>
        </motion.button>

        {/* Avatar */}
        <motion.div
          className="flex items-center gap-2 px-2 py-1 rounded-xl bg-white/[0.03] border border-white/[0.06]"
          whileHover={{ scale: 1.02 }}
        >
          <div className="w-7 h-7 rounded-full bg-linear-to-br from-purple-500 to-purple-700 flex items-center justify-center text-xs font-bold text-white">
            U
          </div>
          <span className="text-sm text-gray-300 hidden sm:block">User</span>
        </motion.div>

        {/* Create button */}
        {onCreateDiary && (
          <Button variant="primary" size="sm" onClick={onCreateDiary}>
            ✦ New Diary
          </Button>
        )}
      </div>
    </motion.header>
  );
}
