import { motion } from "framer-motion";
import { useState } from "react";

interface TimeCapsuleFormProps {
  onSchedule: (unlockDate: number) => void;
  onCancel: () => void;
  scheduledDate?: number;
}

export function TimeCapsuleForm({
  onSchedule,
  onCancel,
  scheduledDate,
}: TimeCapsuleFormProps) {
  const [date, setDate] = useState(
    scheduledDate
      ? new Date(scheduledDate).toISOString().split("T")[0]
      : new Date(Date.now() + 365 * 24 * 60 * 60 * 1000)
          .toISOString()
          .split("T")[0],
  );

  const presets = [
    { label: "1 Year", ms: 365 * 24 * 60 * 60 * 1000 },
    { label: "5 Years", ms: 5 * 365 * 24 * 60 * 60 * 1000 },
    { label: "10 Years", ms: 10 * 365 * 24 * 60 * 60 * 1000 },
  ];

  return (
    <motion.div
      className="bg-white/5 border border-white/10 rounded-xl p-4 space-y-3"
      initial={{ opacity: 0, y: -10, height: 0 }}
      animate={{ opacity: 1, y: 0, height: "auto" }}
      exit={{ opacity: 0, y: -10, height: 0 }}
    >
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-white">🔒 Time Capsule</h3>
        <button
          onClick={onCancel}
          className="text-gray-500 hover:text-gray-300 text-xs"
        >
          ✕
        </button>
      </div>

      <p className="text-xs text-gray-500">
        This entry will remain hidden until the unlock date
      </p>

      <div className="flex gap-2">
        {presets.map((preset) => (
          <button
            key={preset.label}
            onClick={() => onSchedule(Date.now() + preset.ms)}
            className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-xs text-gray-300 hover:border-purple-400/50 transition-all"
          >
            {preset.label}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <div className="flex-1 h-px bg-white/10" />
        <span className="text-xs text-gray-600">or</span>
        <div className="flex-1 h-px bg-white/10" />
      </div>

      <div>
        <label className="text-xs text-gray-400 block mb-1">Custom date</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-purple-400/50"
        />
      </div>

      <button
        onClick={() => onSchedule(new Date(date).getTime())}
        className="w-full py-2 bg-purple-500/20 text-purple-300 rounded-lg text-sm font-medium hover:bg-purple-500/30 transition-all"
      >
        Seal Until Date ✦
      </button>
    </motion.div>
  );
}
