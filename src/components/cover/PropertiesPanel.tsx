import { motion } from "framer-motion";
import type { DiaryCover } from "../../types/diary";

interface PropertiesPanelProps {
  cover: DiaryCover;
  onChange: (cover: DiaryCover) => void;
}

const FONT_OPTIONS = [
  { id: "serif", name: "Serif", font: "font-serif" },
  { id: "sans", name: "Sans", font: "font-sans" },
  { id: "mono", name: "Mono", font: "font-mono" },
  { id: "cursive", name: "Cursive", font: 'font-["Cedarville_Cursive",cursive]' },
  { id: "fantasy", name: "Fantasy", font: 'font-["Cinzel",serif]' },
];

const COLOR_PRESETS = [
  "#fbbf24", "#ffffff", "#fce7f3", "#c4b5fd",
  "#22d3ee", "#34d399", "#fb7185", "#f472b6",
  "#f97316", "#a78bfa",
];

export function PropertiesPanel({ cover, onChange }: PropertiesPanelProps) {
  const update = (partial: Partial<DiaryCover>) => {
    onChange({ ...cover, ...partial });
  };

  return (
    <div className="rounded-3xl border border-white/10 bg-[#111122] shadow-2xl p-5 space-y-5">
      <h3 className="font-heading text-gold font-bold text-lg">Properties</h3>

      {/* Title */}
      <div>
        <label className="text-[10px] text-gray-500 uppercase tracking-wider mb-1.5 block">
          Title Text
        </label>
        <input
          type="text"
          value={cover.title}
          onChange={(e) => update({ title: e.target.value })}
          className="w-full px-3 py-2 bg-white/[0.03] border border-white/[0.06] rounded-xl text-sm text-white placeholder-gray-600 focus:outline-none focus:border-purple-500/40 focus:ring-2 focus:ring-purple-500/15 transition-all"
          placeholder="My Diary"
        />
      </div>

      {/* Font */}
      <div>
        <label className="text-[10px] text-gray-500 uppercase tracking-wider mb-1.5 block">
          Font Style
        </label>
        <div className="grid grid-cols-5 gap-1">
          {FONT_OPTIONS.map((f) => (
            <motion.button
              key={f.id}
              onClick={() => update({ titleFont: f.id })}
              className={`px-2 py-1.5 rounded-lg text-xs transition-all ${
                cover.titleFont === f.id
                  ? "bg-purple-500/15 text-purple-300 border border-purple-500/30"
                  : "bg-white/[0.03] text-gray-500 hover:text-gray-300 border border-transparent"
              } ${f.font}`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {f.name}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Size + Weight */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-[10px] text-gray-500 uppercase tracking-wider mb-1.5 block">
            Size: {cover.titleSize}px
          </label>
          <input
            type="range"
            min="12"
            max="48"
            value={cover.titleSize}
            onChange={(e) => update({ titleSize: Number(e.target.value) })}
            className="w-full accent-purple-500"
          />
        </div>
        <div>
          <label className="text-[10px] text-gray-500 uppercase tracking-wider mb-1.5 block">
            Weight: {cover.titleWeight}
          </label>
          <input
            type="range"
            min="400"
            max="900"
            step="100"
            value={cover.titleWeight}
            onChange={(e) => update({ titleWeight: Number(e.target.value) })}
            className="w-full accent-purple-500"
          />
        </div>
      </div>

      {/* Color */}
      <div>
        <label className="text-[10px] text-gray-500 uppercase tracking-wider mb-1.5 block">
          Title Color
        </label>
        <div className="flex flex-wrap gap-2">
          {COLOR_PRESETS.map((c) => (
            <motion.button
              key={c}
              onClick={() => update({ titleColor: c })}
              className={`w-7 h-7 rounded-full border-2 transition-all ${
                cover.titleColor === c
                  ? "border-gold scale-110 ring-2 ring-gold/30"
                  : "border-white/10 hover:border-white/30"
              }`}
              style={{ backgroundColor: c }}
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.9 }}
            />
          ))}
        </div>
      </div>

      {/* Zoom */}
      <div>
        <label className="text-[10px] text-gray-500 uppercase tracking-wider mb-1.5 block">
          Preview Zoom
        </label>
        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-600">50%</span>
          <input type="range" min="50" max="150" defaultValue={100} className="flex-1 accent-purple-500" />
          <span className="text-xs text-gray-600">150%</span>
        </div>
      </div>

      {/* Layer controls */}
      <div className="pt-3 border-t border-white/5">
        <label className="text-[10px] text-gray-500 uppercase tracking-wider mb-2 block">
          Layers
        </label>
        <div className="space-y-1">
          {cover.decorations.length > 0 ? (
            cover.decorations.map((d, i) => (
              <div
                key={d.id}
                className="flex items-center justify-between px-2 py-1.5 bg-white/[0.02] rounded-lg text-xs"
              >
                <span className="text-gray-400">{d.content}</span>
                <span className="text-gray-600">Layer {i + 1}</span>
              </div>
            ))
          ) : (
            <p className="text-xs text-gray-600 text-center py-3">No layers yet</p>
          )}
        </div>
      </div>
    </div>
  );
}
