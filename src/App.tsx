import { Routes, Route, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Layout } from "./components/layout/Layout";
import { AnimatedBackground } from "./components/backgrounds/AnimatedBackground";
import { Sparkles } from "./components/backgrounds/Sparkles";
import { FloatingParticles } from "./components/backgrounds/Particles";
import Welcome from "./pages/Welcome";
import Auth from "./pages/Auth";
import BookshelfDashboard from "./pages/BookshelfDashboard";
import CreateDiary from "./pages/CreateDiary";
import CoverDesignerPage from "./pages/CoverDesignerPage";
import DiaryReader from "./pages/DiaryReader";
import DiaryEditor from "./pages/DiaryEditor";
import Timeline from "./pages/Timeline";
import MoodAnalytics from "./pages/MoodAnalytics";
import SearchCenter from "./pages/SearchCenter";
import BackupRestore from "./pages/BackupRestore";
import Settings from "./pages/Settings";
import EntryReader from "./pages/EntryReader";
import { RightPanelProvider } from "./components/rightpanel/RightPanelProvider";
import { Toaster } from "./components/ui/sonner";
import { TooltipProvider } from "./components/ui/tooltip";
import { useAuthStore } from "./store/authStore";
import { useThemeStore } from "./store/themeStore";
import type { ReactNode } from "react";

function NavRoute({ children }: { children: ReactNode }) {
  return <Layout>{children}</Layout>;
}

function FocusRoute({ children }: { children: ReactNode }) {
  return <Layout hideNav>{children}</Layout>;
}

function App() {
  const { checkSetup, isSetup, unlocked, loading } = useAuthStore();
  const { darkMode } = useThemeStore();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  useEffect(() => {
    checkSetup().then(() => setReady(true));
  }, [checkSetup]);

  if (!ready || loading) {
    return (
      <div className="min-h-screen bg-void flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-2 border-purple-500/30 border-t-purple-500 rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-500 font-mono text-sm">
            Initializing vault...
          </p>
        </div>
      </div>
    );
  }

  return (
    <TooltipProvider>
      <RightPanelProvider>
        {/* Animated backgrounds */}
        <AnimatedBackground />
        <FloatingParticles />
        <Sparkles />

        <Routes>
          <Route
            path="/"
            element={isSetup ? <Navigate to="/auth" replace /> : <Welcome />}
          />
          <Route
            path="/auth"
            element={unlocked ? <Navigate to="/bookshelf" replace /> : <Auth />}
          />
          <Route
            path="/bookshelf"
            element={
              unlocked ? (
                <NavRoute>
                  <BookshelfDashboard />
                </NavRoute>
              ) : (
                <Navigate to="/auth" replace />
              )
            }
          />
          <Route
            path="/diary/new"
            element={
              unlocked ? (
                <FocusRoute>
                  <CreateDiary />
                </FocusRoute>
              ) : (
                <Navigate to="/auth" replace />
              )
            }
          />
          <Route
            path="/diary/:id/cover"
            element={
              unlocked ? (
                <FocusRoute>
                  <CoverDesignerPage />
                </FocusRoute>
              ) : (
                <Navigate to="/auth" replace />
              )
            }
          />
          <Route
            path="/diary/:id"
            element={
              unlocked ? (
                <FocusRoute>
                  <DiaryReader />
                </FocusRoute>
              ) : (
                <Navigate to="/auth" replace />
              )
            }
          />
          <Route
            path="/diary/:id/entry/new"
            element={
              unlocked ? (
                <FocusRoute>
                  <DiaryEditor />
                </FocusRoute>
              ) : (
                <Navigate to="/auth" replace />
              )
            }
          />
          <Route
            path="/diary/:id/entry/:entryId"
            element={
              unlocked ? (
                <FocusRoute>
                  <EntryReader />
                </FocusRoute>
              ) : (
                <Navigate to="/auth" replace />
              )
            }
          />
          <Route
            path="/diary/:id/entry/:entryId/edit"
            element={
              unlocked ? (
                <FocusRoute>
                  <DiaryEditor />
                </FocusRoute>
              ) : (
                <Navigate to="/auth" replace />
              )
            }
          />
          <Route
            path="/timeline"
            element={
              unlocked ? (
                <NavRoute>
                  <Timeline />
                </NavRoute>
              ) : (
                <Navigate to="/auth" replace />
              )
            }
          />
          <Route
            path="/moods"
            element={
              unlocked ? (
                <NavRoute>
                  <MoodAnalytics />
                </NavRoute>
              ) : (
                <Navigate to="/auth" replace />
              )
            }
          />
          <Route
            path="/search"
            element={
              unlocked ? (
                <NavRoute>
                  <SearchCenter />
                </NavRoute>
              ) : (
                <Navigate to="/auth" replace />
              )
            }
          />
          <Route
            path="/backup"
            element={
              unlocked ? (
                <NavRoute>
                  <BackupRestore />
                </NavRoute>
              ) : (
                <Navigate to="/auth" replace />
              )
            }
          />
          <Route
            path="/settings"
            element={
              unlocked ? (
                <NavRoute>
                  <Settings />
                </NavRoute>
              ) : (
                <Navigate to="/auth" replace />
              )
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Toaster />
      </RightPanelProvider>
    </TooltipProvider>
  );
}

export default App;
