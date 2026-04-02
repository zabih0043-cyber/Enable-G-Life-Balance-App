import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Compass, Heart, TrendingUp, Sparkles, Activity, Users, Briefcase, BookOpen } from "lucide-react";
import EnableGLogo from "../shared/EnableGLogo";

const iconMap = { Compass, Heart, TrendingUp, Sparkles, Activity, Users, Briefcase };

export default function DarkNavbar({ sections, activeTab, onTabChange, onGuidanceClick, isGuidance }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-xl bg-[#0a0f1e]/90 border-b border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between py-3 min-h-[72px]">
          <div className="flex items-center gap-2">
            <EnableGLogo size={100} darkMode={true} />
          </div>

          <div className="hidden lg:flex items-center gap-1">
            <button
              onClick={onGuidanceClick}
              className={`relative px-3 py-2 rounded-lg font-heading text-xs font-medium transition-all duration-300 flex items-center gap-1.5 ${
                isGuidance
                  ? "text-[#68BE45]"
                  : "text-white/50 hover:text-white/80 hover:bg-white/[0.04]"
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              Guide
              {isGuidance && (
                <motion.div
                  layoutId="dark-tab-indicator"
                  className="absolute bottom-0 left-2 right-2 h-0.5 bg-[#68BE45] rounded-full"
                />
              )}
            </button>
            {sections.map((s) => {
              const Icon = iconMap[s.icon] || Compass;
              const isActive = !isGuidance && activeTab === s.id;
              return (
                <button
                  key={s.id}
                  onClick={() => onTabChange(s.id)}
                  className={`relative px-3 py-2 rounded-lg font-heading text-xs font-medium transition-all duration-300 flex items-center gap-1.5 ${
                    isActive
                      ? "text-[#68BE45]"
                      : "text-white/50 hover:text-white/80 hover:bg-white/[0.04]"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {s.tabLabel}
                  {isActive && (
                    <motion.div
                      layoutId="dark-tab-indicator"
                      className="absolute bottom-0 left-2 right-2 h-0.5 bg-[#68BE45] rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden w-10 h-10 rounded-lg flex items-center justify-center text-white/60 hover:text-white hover:bg-white/[0.06] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden border-t border-white/[0.06]"
          >
            <div className="px-4 py-3 space-y-1 bg-[#0a0f1e]/95 backdrop-blur-xl">
              <button
                onClick={() => { onGuidanceClick(); setMobileOpen(false); }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-heading text-sm font-medium transition-all ${
                  isGuidance
                    ? "bg-[#68BE45]/10 text-[#68BE45]"
                    : "text-white/50 hover:text-white/80 hover:bg-white/[0.04]"
                }`}
              >
                <BookOpen className="w-4 h-4" />
                Guide
              </button>
              {sections.map((s) => {
                const Icon = iconMap[s.icon] || Compass;
                const isActive = !isGuidance && activeTab === s.id;
                return (
                  <button
                    key={s.id}
                    onClick={() => { onTabChange(s.id); setMobileOpen(false); }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-heading text-sm font-medium transition-all ${
                      isActive
                        ? "bg-[#68BE45]/10 text-[#68BE45]"
                        : "text-white/50 hover:text-white/80 hover:bg-white/[0.04]"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {s.name}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
