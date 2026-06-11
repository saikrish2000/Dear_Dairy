import { motion, AnimatePresence } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import { type ReactNode } from "react";
import { RightPanel } from "../rightpanel";
import { useRightPanel } from "../../hooks/useRightPanel";
import { TopNav } from "./TopNav";
import {
  BookOpen,
  Calendar,
  BarChart3,
  Search,
  HardDrive,
  Settings,
  Feather,
  LayoutTemplate,
  ChevronRight,
  Clock,
} from "lucide-react";

const NAV_ITEMS = [
  { path: "/bookshelf", icon: BookOpen, label: "Bookshelf" },
  { path: "/timeline", icon: Calendar, label: "Timeline" },
  { path: "/timeline", icon: Clock, label: "Calendar" },
  { path: "/search", icon: Search, label: "Search" },
  { path: "/moods", icon: BarChart3, label: "Analytics" },
  { path: "/backup", icon: HardDrive, label: "Time Capsules" },
  { path: "/settings", icon: LayoutTemplate, label: "Templates" },
  { path: "/settings", icon: Settings, label: "Settings" },
] as const;

interface LayoutProps {
  children: ReactNode;
  hideNav?: boolean;
}

export function Layout({ children, hideNav = false }: LayoutProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const activePath = "/" + location.pathname.split("/")[1];
  const {
    isOpen: rightPanelOpen,
    toggle: toggleRightPanel,
    setIsOpen: setRightPanelOpen,
  } = useRightPanel();

  const match = location.pathname.match(/^\/diary\/([^/]+)/);
  const diaryId = match?.[1];

  return (
    <div className="min-h-screen bg-linear-to-br from-midnight to-midnight/95 flex">
      {/* Desktop sidebar - 280px */}
      {!hideNav && (
        <motion.nav
          className="hidden md:flex flex-col fixed left-0 top-0 bottom-0 w-[280px] bg-[#080814] border-r border-white/5 z-50 py-8 px-4"
          initial={{ x: -280 }}
          animate={{ x: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
        >
          {/* Logo */}
          <motion.div
            className="flex items-center gap-3 mb-10 px-4"
            whileHover={{ scale: 1.02 }}
          >
            <div className="p-2.5 rounded-2xl bg-linear-to-br from-purple-500/30 to-purple-600/20 border border-purple-500/30 flex items-center justify-center">
              <Feather className="w-5 h-5 text-purple-400" />
            </div>
            <span className="font-heading text-xl text-gold font-bold tracking-wide">
              Dear Dairy
            </span>
          </motion.div>

          {/* Navigation items */}
          <div className="flex-1 space-y-1 px-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activePath === item.path;
              const Icon = item.icon;
              return (
                <motion.button
                  key={`${item.path}-${item.label}`}
                  onClick={() => navigate(item.path)}
                  className={`relative flex items-center gap-3 w-full px-4 py-2.5 rounded-xl transition-all group ${
                    isActive
                      ? "bg-purple-500/15 text-purple-300"
                      : "text-white/50 hover:text-white/80 hover:bg-white/3"
                  }`}
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {isActive && (
                    <motion.div
                      layoutId="sidebar-active"
                      className="absolute inset-0 rounded-xl border border-purple-500/30"
                      style={{
                        background: "linear-gradient(135deg, rgba(124,58,237,0.12) 0%, rgba(124,58,237,0.05) 100%)",
                      }}
                      transition={{ type: "spring", damping: 20, stiffness: 200 }}
                    />
                  )}
                  <Icon
                    className={`w-4 h-4 relative z-10 transition-colors ${
                      isActive ? "text-purple-400" : "text-white/40 group-hover:text-white/60"
                    }`}
                    strokeWidth={1.8}
                  />
                  <span
                    className={`relative z-10 text-sm font-medium transition-colors ${
                      isActive ? "text-purple-300" : "text-white/50 group-hover:text-white/70"
                    }`}
                  >
                    {item.label}
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* Divider */}
          <div className="mx-6 my-4 h-px bg-white/5" />

          {/* Customize button */}
          {diaryId && (
            <motion.button
              onClick={toggleRightPanel}
              className={`relative flex items-center gap-3 w-full px-4 py-2.5 rounded-xl transition-all group ${
                rightPanelOpen
                  ? "bg-purple-500/15 text-purple-300"
                  : "text-white/50 hover:text-white/80 hover:bg-white/3"
              }`}
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.98 }}
            >
              {rightPanelOpen && (
                <motion.div
                  layoutId="sidebar-customize"
                  className="absolute inset-0 rounded-xl border border-purple-500/30"
                  style={{
                    background: "linear-gradient(135deg, rgba(124,58,237,0.12) 0%, rgba(124,58,237,0.05) 100%)",
                  }}
                  transition={{ type: "spring", damping: 20, stiffness: 200 }}
                />
              )}
              <ChevronRight
                className={`w-4 h-4 relative z-10 transition-colors ${
                  rightPanelOpen ? "text-purple-400" : "text-white/40 group-hover:text-white/60"
                }`}
                strokeWidth={1.8}
              />
              <span
                className={`relative z-10 text-sm font-medium transition-colors ${
                  rightPanelOpen ? "text-purple-300" : "text-white/50 group-hover:text-white/70"
                }`}
              >
                Customize
              </span>
            </motion.button>
          )}
        </motion.nav>
      )}

      {/* Main content + Right Panel */}
      <div className={`flex-1 flex flex-col ${!hideNav ? "md:ml-[280px]" : ""}`}>
        {!hideNav && <TopNav />}
        <div className="flex flex-1">
          <div className="flex-1 flex flex-col min-w-0">
            <AnimatePresence mode="wait">
              <motion.main
                key={location.pathname}
                className="flex-1"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                {children}
              </motion.main>
            </AnimatePresence>
          </div>

          {/* Right panel */}
          <RightPanel
            isOpen={rightPanelOpen}
            onClose={() => setRightPanelOpen(false)}
            diaryId={diaryId}
          />
        </div>
      </div>

      {/* Mobile bottom nav */}
      {!hideNav && (
        <motion.nav
          className="md:hidden fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around px-3 py-2 bg-white/2 backdrop-blur-xl border-t border-white/5 safe-area-bottom gap-1"
          initial={{ y: 70 }}
          animate={{ y: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
        >
          {NAV_ITEMS.slice(0, 5).map((item) => {
            const isActive = activePath === item.path;
            const Icon = item.icon;
            return (
              <motion.button
                key={`mobile-${item.path}-${item.label}`}
                onClick={() => navigate(item.path)}
                className={`relative flex flex-col items-center gap-1 py-2 px-2.5 rounded-lg transition-all flex-1 group ${
                  isActive ? "bg-purple-500/20" : ""
                }`}
                whileTap={{ scale: 0.92 }}
              >
                {isActive && (
                  <motion.div
                    layoutId="mobile-nav-active"
                    className="absolute inset-0 rounded-lg border border-purple-500/30"
                    style={{ background: "rgba(124,58,237,0.1)" }}
                    transition={{ type: "spring", damping: 20, stiffness: 200 }}
                  />
                )}
                <Icon
                  className={`w-5 h-5 relative z-10 transition-colors ${
                    isActive ? "text-purple-400" : "text-white/50 group-active:text-white/80"
                  }`}
                  strokeWidth={1.8}
                />
                <span
                  className={`text-[10px] relative z-10 leading-tight font-medium transition-colors ${
                    isActive ? "text-purple-300" : "text-white/40"
                  }`}
                >
                  {item.label}
                </span>
              </motion.button>
            );
          })}
        </motion.nav>
      )}

      {/* Mobile bottom spacer */}
      {!hideNav && <div className="md:hidden h-20" />}
    </div>
  );
}
