import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Compass, Heart, TrendingUp, Sparkles, Activity, Users, Briefcase, BookOpen } from "lucide-react";
import EnableGLogo from "../shared/EnableGLogo";

const iconMap = { Compass, Heart, TrendingUp, Sparkles, Activity, Users, Briefcase };

export default function LightNavbar({ sections, activeTab, onTabChange, onGuidanceClick, isGuidance }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-100 shadow-sm shadow-slate-100/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between py-3 min-h-[72px]">
          <div className="flex items-center gap-2">
            <EnableGLogo size={100} />
          </div>

          <div className="hidden lg:flex items-center">
            <div className="flex items-center bg-slate-50 rounded-2xl p-1 gap-0.5">
              <button
                onClick={onGuidanceClick}
                className={`relative px-3 py-2 rounded-xl font-heading text-xs font-medium transition-all duration-300 flex items-center gap-1.5 ${
                  isGuidance ? "text-white" : "text-slate-500 hover:text-slate-700"
                }`}
              >
                {isGuidance && (
                  <motion.div
                    layoutId="light-tab-bg"
                    className="absolute inset-0 bg-[#68BE45] rounded-xl shadow-md shadow-green-200"
                    transition={{ type: "spring", duration: 0.5 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" />
                  Guide
                </span>
              </button>
              {sections.map((s) => {
                const Icon = iconMap[s.icon] || Compass;
                const isActive = !isGuidance && activeTab === s.id;
                return (
                  <button
                    key={s.id}
                    onClick={() => onTabChange(s.id)}
                    className={`relative px-3 py-2 rounded-xl font-heading text-xs font-medium transition-all duration-300 flex items-center gap-1.5 ${
                      isActive ? "text-white" : "text-slate-500 hover:text-slate-700"
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="light-tab-bg"
                        className="absolute inset-0 bg-[#68BE45] rounded-xl shadow-md shadow-green-200"
                        transition={{ type: "spring", duration: 0.5 }}
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1.5">
                      <Icon className="w-3.5 h-3.5" />
                      {s.tabLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden w-10 h-10 rounded-xl flex items-center justify-center text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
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
            className="lg:hidden overflow-hidden border-t border-slate-100"
          >
            <div className="px-4 py-3 space-y-1 bg-white/95 backdrop-blur-xl">
              <button
                onClick={() => { onGuidanceClick(); setMobileOpen(false); }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-heading text-sm font-medium transition-all ${
                  isGuidance
                    ? "bg-[#68BE45]/10 text-[#68BE45]"
                    : "text-slate-500 hover:text-slate-700 hover:bg-slate-50"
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
                        : "text-slate-500 hover:text-slate-700 hover:bg-slate-50"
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
