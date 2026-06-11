import { motion } from "framer-motion";
import {
  Bold,
  Italic,
  Underline,
  List,
  AlignLeft,
  Image,
  Sticker,
  Mic,
  Paperclip,
  FileText,
} from "lucide-react";

interface ToolbarAction {
  icon: typeof Bold;
  label: string;
  onClick?: () => void;
  active?: boolean;
}

const TOOLBAR_ACTIONS: ToolbarAction[] = [
  { icon: Bold, label: "Bold" },
  { icon: Italic, label: "Italic" },
  { icon: Underline, label: "Underline" },
  { icon: List, label: "List" },
  { icon: AlignLeft, label: "Align" },
  { icon: Image, label: "Image" },
  { icon: Sticker, label: "Sticker" },
  { icon: Mic, label: "Voice Note" },
  { icon: Paperclip, label: "Attach" },
];

interface BottomToolbarProps {
  className?: string;
}

export function BottomToolbar({ className = "" }: BottomToolbarProps) {
  return (
    <motion.div
      className={`flex items-center gap-1 px-4 py-2 bg-[#111122] border border-white/10 rounded-2xl shadow-2xl ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", damping: 20 }}
    >
      {TOOLBAR_ACTIONS.map((action) => (
        <motion.button
          key={action.label}
          className="relative w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-purple-300 hover:bg-purple-500/10 transition-all"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          title={action.label}
        >
          <action.icon className="w-4 h-4" strokeWidth={1.8} />
        </motion.button>
      ))}

      {/* Separator */}
      <div className="w-px h-6 bg-white/5 mx-1" />

      {/* New Page */}
      <motion.button
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-medium hover:bg-purple-500/20 transition-all"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <FileText className="w-3.5 h-3.5" strokeWidth={2} />
        New Page
      </motion.button>
    </motion.div>
  );
}
