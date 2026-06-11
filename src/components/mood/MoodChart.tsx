import { motion } from "framer-motion";
import { useMemo } from "react";
import type { DiaryEntry } from "../../types/diary";
import { MOOD_EMOJIS } from "../../types/diary";

interface MoodChartProps {
  entries: DiaryEntry[];
  days?: number;
}

const MOOD_SCORES: Record<string, number> = {
  happy: 5,
  excited: 5,
  grateful: 4,
  calm: 4,
  anxious: 2,
  sad: 1,
  angry: 1,
};

export function MoodChart({ entries, days = 30 }: MoodChartProps) {
  const data = useMemo(() => {
    const now = Date.now();
    const cutoff = now - days * 24 * 60 * 60 * 1000;
    const recent = entries.filter(
      (e) => !e.deleted && e.mood && e.createdAt >= cutoff,
    );
    const daily: { date: string; scores: number[]; moods: string[] }[] = [];

    for (let i = days - 1; i >= 0; i--) {
      const d = new Date(now - i * 24 * 60 * 60 * 1000);
      const key = d.toISOString().split("T")[0];
      const dayEntries = recent.filter(
        (e) => new Date(e.createdAt).toISOString().split("T")[0] === key,
      );
      daily.push({
        date: key,
        scores: dayEntries
          .map((e) => MOOD_SCORES[e.mood || ""] || 3)
          .filter(Boolean),
        moods: dayEntries.map((e) => e.mood || "").filter(Boolean),
      });
    }

    return daily;
  }, [entries, days]);

  const maxScore = 5;
  const barMaxHeight = 120;
  const avgScore =
    data.length > 0
      ? data.reduce((sum, d) => {
          const avg =
            d.scores.length > 0
              ? d.scores.reduce((a, b) => a + b, 0) / d.scores.length
              : 0;
          return sum + avg;
        }, 0) / data.length
      : 0;

  return (
    <div className="space-y-6">
      {/* Average score with gold accent */}
      <div className="flex items-center gap-4">
        <div className="flex-1">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs text-gray-500">Average mood</span>
            <span className="text-xs text-gold">
              {avgScore.toFixed(1)} / 5
            </span>
          </div>
          <div className="h-2 bg-white/5 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-linear-to-r from-purple-500/50 via-purple-500 to-gold"
              initial={{ width: 0 }}
              animate={{ width: `${(avgScore / maxScore) * 100}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
          </div>
        </div>
        <motion.span
          className="text-2xl"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {avgScore >= 4
            ? "😊"
            : avgScore >= 3
              ? "😌"
              : avgScore >= 2
                ? "😔"
                : "😰"}
        </motion.span>
      </div>

      {/* Bar chart */}
      <div className="flex items-end gap-0.5 h-[130px]">
        {data.map((day, i) => {
          const avg =
            day.scores.length > 0
              ? day.scores.reduce((a, b) => a + b, 0) / day.scores.length
              : 0;
          const height = (avg / maxScore) * barMaxHeight;

          return (
            <div
              key={day.date}
              className="flex-1 flex flex-col items-center justify-end group relative"
            >
              {day.scores.length > 0 && (
                <motion.div
                  className="w-full rounded-t-sm cursor-pointer"
                  initial={{ height: 0 }}
                  animate={{ height: `${Math.max(height, 4)}px` }}
                  transition={{ duration: 0.5, delay: i * 0.01 }}
                  style={{
                    background:
                      avg >= 4
                        ? "#F4C16D"
                        : avg >= 3
                          ? "#C084FC"
                          : avg >= 2
                            ? "#7C3AED"
                            : "#581C87",
                    opacity: day.scores.length > 0 ? 0.8 : 0.1,
                  }}
                >
                  {/* Tooltip */}
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 border border-white/10 rounded-lg px-2 py-1 text-[10px] text-white opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-10">
                    {day.date}:{" "}
                    {day.moods.map((m) => MOOD_EMOJIS[m] || m).join(" ")}
                  </div>
                </motion.div>
              )}
              {i % 7 === 0 && (
                <span className="text-[7px] text-gray-700 mt-1">
                  {new Date(day.date).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })}
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 text-[10px] text-gray-500">
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-sm" style={{ backgroundColor: '#F4C16D' }} /> Great
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-sm" style={{ backgroundColor: '#C084FC' }} /> Good
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-sm" style={{ backgroundColor: '#7C3AED' }} /> Okay
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-sm" style={{ backgroundColor: '#581C87' }} /> Low
        </span>
      </div>
    </div>
  );
}
