import { motion } from "framer-motion";
import { useNavigate, useParams } from "react-router-dom";
import { useState, useEffect, useCallback } from "react";
import { Button } from "../components/ui/button";
import { CoverCanvas } from "../components/cover/CoverCanvas";
import { AssetsPanel } from "../components/cover/AssetsPanel";
import { PropertiesPanel } from "../components/cover/PropertiesPanel";
import { KEYCHAIN_PRESETS } from "../types/keychain";
import { useDiaryStore } from "../store/diaryStore";
import type { DiaryCover, Keychain } from "../types/diary";

export default function CoverDesignerPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { diaries, loadDiaries, updateDiary } = useDiaryStore();
  const [activeAssetTab, setActiveAssetTab] = useState("backgrounds");

  const [cover, setCover] = useState<DiaryCover>({
    background: "leather-brown",
    title: "My Diary",
    titleFont: "serif",
    titleSize: 24,
    titleWeight: 700,
    titleColor: "#fbbf24",
    titlePosition: { x: 50, y: 45 },
    decorations: [],
    keychains: [],
  });

  useEffect(() => {
    loadDiaries();
  }, [loadDiaries]);

  useEffect(() => {
    const diary = diaries.find((d) => d.id === id);
    if (diary) {
      setCover(diary.cover);
    }
  }, [id, diaries]);

  const addDecoration = useCallback((emoji: string) => {
    setCover((prev) => ({
      ...prev,
      decorations: [
        ...prev.decorations,
        {
          id: crypto.randomUUID(),
          type: "emoji",
          content: emoji,
          position: { x: 20 + Math.random() * 60, y: 20 + Math.random() * 50 },
          rotation: Math.random() * 30 - 15,
          scale: 0.8 + Math.random() * 0.7,
          zIndex: prev.decorations.length + 1,
        },
      ],
    }));
  }, []);

  const addKeychain = useCallback((preset: (typeof KEYCHAIN_PRESETS)[0]) => {
    setCover((prev) => ({
      ...prev,
      keychains: [
        ...prev.keychains,
        {
          id: crypto.randomUUID(),
          type: preset.id,
          emoji: preset.emoji,
          position: { x: 10 + Math.random() * 80, y: 10 + Math.random() * 70 },
          rotation: 0,
          scale: 1,
          zIndex: prev.keychains.length + 1,
          animation: preset.defaultAnimation as Keychain["animation"],
        },
      ],
    }));
  }, []);

  const handleSave = async () => {
    if (id) {
      const diary = diaries.find((d) => d.id === id);
      if (diary) {
        await updateDiary({ ...diary, cover, updatedAt: Date.now() });
      }
    }
    navigate(`/diary/${id}`);
  };

  return (
    <div className="min-h-screen bg-[#080814]">
      {/* Top bar */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/5">
        <div className="flex items-center gap-4">
          <motion.button
            className="text-gray-500 hover:text-gray-300 transition-colors flex items-center gap-2 text-sm"
            onClick={() => navigate(`/diary/${id}`)}
            whileHover={{ x: -3 }}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
            </svg>
            Back
          </motion.button>
          <div className="w-px h-5 bg-white/5" />
          <h1 className="font-display text-lg text-gold font-bold">Cover Designer</h1>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={() => navigate(`/diary/${id}`)}>
            Cancel
          </Button>
          <Button variant="primary" size="sm" onClick={handleSave}>
            Save Cover ✦
          </Button>
        </div>
      </div>

      {/* Canva-like 3-panel layout */}
      <div className="flex h-[calc(100vh-57px)]">
        {/* Left: Assets Panel */}
        <motion.div
          className="w-72 border-r border-white/5 overflow-y-auto scrollbar-thin p-4"
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <AssetsPanel
            activeAssetTab={activeAssetTab}
            onSetActiveTab={setActiveAssetTab}
            coverBackground={cover.background}
            onSelectBackground={(bg) => setCover((prev) => ({ ...prev, background: bg }))}
            onAddDecoration={addDecoration}
            onAddKeychain={addKeychain}
            existingDecorations={cover.decorations}
            onClearDecorations={() => setCover((prev) => ({ ...prev, decorations: [] }))}
            keychainsCount={cover.keychains.length}
            onClearKeychains={() => setCover((prev) => ({ ...prev, keychains: [] }))}
          />
        </motion.div>

        {/* Center: Canvas */}
        <motion.div
          className="flex-1 flex items-center justify-center overflow-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="p-8">
            <CoverCanvas cover={cover} size="lg" />
          </div>
        </motion.div>

        {/* Right: Properties Panel */}
        <motion.div
          className="w-80 border-l border-white/5 overflow-y-auto scrollbar-thin p-4"
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.15 }}
        >
          <PropertiesPanel cover={cover} onChange={setCover} />
        </motion.div>
      </div>
    </div>
  );
}
