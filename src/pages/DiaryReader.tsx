import { motion } from "framer-motion";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useCallback, useState } from "react";
import { Button } from "../components/ui/button";
import { BookReader } from "../components/reader/BookReader";
import { EntryList } from "../components/reader/EntryList";
import { EntryMetadata } from "../components/reader/EntryMetadata";
import { useDiaryStore } from "../store/diaryStore";
import { useRightPanel } from "../hooks/useRightPanel";

export default function DiaryReader() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { diaries, entries, loadDiaries, loadEntries } = useDiaryStore();
  const { toggle: toggleRightPanel } = useRightPanel();
  const [activeEntry, setActiveEntry] = useState<any>(null);

  useEffect(() => {
    loadDiaries();
  }, [loadDiaries]);

  useEffect(() => {
    if (id) {
      loadEntries(id);
    }
  }, [id, loadEntries]);

  const currentDiary = diaries.find((d) => d.id === id);
  const activeEntries = entries.filter((e) => !e.deleted && e.diaryId === id);

  const handleSelectEntry = useCallback((entry: any) => {
    setActiveEntry(entry);
  }, []);

  const handleCreateEntry = useCallback(() => {
    navigate(`/diary/${id}/entry/new`);
  }, [navigate, id]);

  const handleViewEntry = useCallback(
    (entry: any) => {
      navigate(`/diary/${id}/entry/${entry.id}`);
    },
    [navigate, id],
  );

  if (!currentDiary) {
    return (
      <div className="min-h-screen bg-midnight flex items-center justify-center">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
        >
          <motion.div
            className="w-12 h-12 border-2 border-purple-500/30 border-t-purple-500 rounded-full animate-spin mx-auto mb-4"
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          />
          <p className="text-gray-500 text-sm">Loading diary...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen animated-gradient">
      {/* Ambient glow */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[150px]" />
      </div>

      {/* Top bar */}
      <div className="relative z-10 flex items-center justify-between px-4 md:px-6 py-4 border-b border-white/[0.04]">
        <motion.button
          className="text-gray-500 hover:text-gray-300 transition-colors flex items-center gap-2 text-sm"
          onClick={() => navigate("/bookshelf")}
          whileHover={{ x: -3 }}
        >
          <svg
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Bookshelf
        </motion.button>

        <div className="flex items-center gap-2">
          <span className="font-display text-lg font-bold text-gold hidden md:block">
            {currentDiary.title}
          </span>
          <Button variant="ghost" size="sm" onClick={toggleRightPanel}>
            🎨
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate(`/diary/${id}/cover`)}
          >
            Cover
          </Button>
          <Button variant="primary" size="sm" onClick={handleCreateEntry}>
            ✦ New Entry
          </Button>
        </div>
      </div>

      {/* Split view: EntryList | BookReader | Metadata */}
      <div className="relative z-10 grid md:grid-cols-4 gap-0 h-[calc(100vh-60px)]">
        {/* Left: Entry List */}
        <aside className="hidden md:block md:col-span-1 border-r border-white/[0.04] overflow-hidden">
          <div className="p-4 border-b border-white/[0.04]">
            <h3 className="font-heading text-sm text-gold font-semibold">
              {activeEntries.length}{" "}
              {activeEntries.length === 1 ? "entry" : "entries"}
            </h3>
          </div>
          <EntryList
            entries={activeEntries}
            activeEntry={activeEntry}
            onSelect={handleSelectEntry}
            onView={handleViewEntry}
          />
        </aside>

        {/* Center: Book Reader */}
        <main className="md:col-span-2 overflow-y-auto p-4 md:p-6">
          {activeEntries.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <motion.div
                className="text-7xl mb-6"
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 3 }}
              >
                📖
              </motion.div>
              <h2 className="font-heading text-2xl text-white mb-2">
                Your diary is empty
              </h2>
              <p className="text-gray-500 mb-6">
                Write your first entry to fill these pages
              </p>
              <Button variant="primary" size="lg" onClick={handleCreateEntry}>
                ✦ Write Your First Entry
              </Button>
            </div>
          ) : (
            <BookReader
              entries={activeEntries}
              coverBackground={currentDiary.cover.background}
              paperStyle={currentDiary.paperStyle}
              diaryTitle={currentDiary.title}
              onSelectEntry={handleSelectEntry}
              onCreateEntry={handleCreateEntry}
            />
          )}
        </main>

        {/* Right: Entry Metadata */}
        <aside className="hidden lg:block md:col-span-1 border-l border-white/[0.04] overflow-y-auto p-4">
          {activeEntry ? (
            <div className="space-y-4">
              <EntryMetadata entry={activeEntry} />
              <Button
                variant="primary"
                className="w-full"
                size="sm"
                onClick={() => handleViewEntry(activeEntry)}
              >
                📖 Read Full Entry
              </Button>
              <Button
                variant="secondary"
                className="w-full"
                size="sm"
                onClick={() =>
                  navigate(`/diary/${id}/entry/${activeEntry.id}/edit`)
                }
              >
                ✏️ Edit Entry
              </Button>
            </div>
          ) : (
            <div className="text-center py-12 text-gray-600">
              <div className="text-3xl mb-3">👆</div>
              <p className="text-sm">
                Select an entry from the list to see details
              </p>
            </div>
          )}
        </aside>
      </div>

      {/* Mobile entry list (below top bar) */}
      <div className="md:hidden relative z-10 p-4">
        <EntryList
          entries={activeEntries}
          activeEntry={activeEntry}
          onSelect={handleSelectEntry}
          onView={handleViewEntry}
        />
      </div>
    </div>
  );
}
