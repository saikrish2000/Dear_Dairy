import { motion } from "framer-motion";
import { COVER_BACKGROUNDS, KEYCHAIN_PRESETS } from "../../types/keychain";

interface AssetsPanelProps {
  activeAssetTab: string;
  onSetActiveTab: (tab: string) => void;
  coverBackground: string;
  onSelectBackground: (id: string) => void;
  onAddDecoration: (emoji: string) => void;
  onAddKeychain: (preset: any) => void;
  existingDecorations: { id: string; content: string }[];
  onClearDecorations: () => void;
  keychainsCount: number;
  onClearKeychains: () => void;
}

const DECORATIONS = [
  "✨", "🌟", "💫", "⭐", "🌙", "☀️", "🌸", "🌺",
  "🦋", "💎", "👑", "🎀", "📜", "🔮", "🗝️", "❤️",
  "🌿", "🍀", "🌻", "🕊️",
];

const ASSET_TABS = [
  { id: "backgrounds", label: "Backgrounds", icon: "🎨" },
  { id: "decorations", label: "Decorate", icon: "✨" },
  { id: "keychains", label: "Keychains", icon: "🔑" },
  { id: "stickers", label: "Stickers", icon: "📋" },
];

export function AssetsPanel({
  activeAssetTab,
  onSetActiveTab,
  coverBackground,
  onSelectBackground,
  onAddDecoration,
  onAddKeychain,
  existingDecorations,
  onClearDecorations,
  keychainsCount,
  onClearKeychains,
}: AssetsPanelProps) {
  return (
    <div className="rounded-3xl border border-white/10 bg-[#111122] shadow-2xl overflow-hidden">
      {/* Tab bar */}
      <div className="flex border-b border-white/5">
        {ASSET_TABS.map((tab) => (
          <motion.button
            key={tab.id}
            onClick={() => onSetActiveTab(tab.id)}
            className={`flex-1 py-3 text-xs font-medium transition-all relative ${
              activeAssetTab === tab.id
                ? "text-purple-300"
                : "text-gray-600 hover:text-gray-400"
            }`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {activeAssetTab === tab.id && (
              <motion.div
                layoutId="asset-tab-active"
                className="absolute bottom-0 left-2 right-2 h-0.5 bg-purple-500 rounded-full"
                transition={{ type: "spring", damping: 20 }}
              />
            )}
            <span className="block text-lg mb-0.5">{tab.icon}</span>
            {tab.label}
          </motion.button>
        ))}
      </div>

      {/* Tab content */}
      <motion.div
        key={activeAssetTab}
        className="p-4 max-h-[400px] overflow-y-auto scrollbar-thin"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.15 }}
      >
        {/* Backgrounds */}
        {activeAssetTab === "backgrounds" && (
          <div className="grid grid-cols-4 gap-2">
            {COVER_BACKGROUNDS.map((bg) => (
              <motion.button
                key={bg.id}
                onClick={() => onSelectBackground(bg.id)}
                className={`h-14 rounded-xl border-2 transition-all overflow-hidden relative ${
                  coverBackground === bg.id
                    ? "border-purple-400/50 ring-2 ring-purple-500/20"
                    : "border-white/5 hover:border-white/20"
                } ${bg.class}`}
                whileHover={{ scale: 1.08, y: -2 }}
                whileTap={{ scale: 0.95 }}
                title={bg.name}
              >
                <div className="absolute inset-0 bg-black/20" />
                {coverBackground === bg.id && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-4 h-4 rounded-full bg-purple-500 border-2 border-white" />
                  </div>
                )}
              </motion.button>
            ))}
          </div>
        )}

        {/* Decorations */}
        {activeAssetTab === "decorations" && (
          <div>
            <div className="grid grid-cols-5 gap-2">
              {DECORATIONS.map((emoji, i) => (
                <motion.button
                  key={i}
                  onClick={() => onAddDecoration(emoji)}
                  className="p-2 bg-white/[0.03] border border-white/[0.06] rounded-xl hover:border-purple-400/30 hover:bg-purple-500/5 transition-all text-xl"
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {emoji}
                </motion.button>
              ))}
            </div>
            {existingDecorations.length > 0 && (
              <div className="mt-3 pt-3 border-t border-white/5">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">
                    {existingDecorations.length} placed
                  </span>
                  <button
                    onClick={onClearDecorations}
                    className="text-xs text-red-400/80 hover:text-red-400 transition-colors"
                  >
                    Clear all
                  </button>
                </div>
                <div className="flex flex-wrap gap-1 mt-2">
                  {existingDecorations.map((d) => (
                    <span
                      key={d.id}
                      className="px-2 py-1 bg-white/[0.03] rounded-lg text-sm"
                    >
                      {d.content}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Keychains */}
        {activeAssetTab === "keychains" && (
          <div>
            <div className="grid grid-cols-3 gap-2">
              {KEYCHAIN_PRESETS.map((preset) => (
                <motion.button
                  key={preset.id}
                  onClick={() => onAddKeychain(preset)}
                  className="flex flex-col items-center gap-1 p-3 bg-white/[0.03] border border-white/[0.06] rounded-xl hover:border-purple-400/30 hover:bg-purple-500/5 transition-all"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="text-2xl">{preset.emoji}</span>
                  <span className="text-[9px] text-gray-600">{preset.name}</span>
                </motion.button>
              ))}
            </div>
            {keychainsCount > 0 && (
              <div className="mt-3 pt-3 border-t border-white/5">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">
                    {keychainsCount} keychains
                  </span>
                  <button
                    onClick={onClearKeychains}
                    className="text-xs text-red-400/80 hover:text-red-400 transition-colors"
                  >
                    Clear all
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Stickers */}
        {activeAssetTab === "stickers" && (
          <div className="text-center py-8">
            <span className="text-4xl block mb-2">📋</span>
            <p className="text-xs text-gray-600">
              Drag stickers from the sticker panel onto your cover
            </p>
          </div>
        )}
      </motion.div>
    </div>
  );
}
