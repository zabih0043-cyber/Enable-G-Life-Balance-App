import { useState } from "react";
import { WHEEL_SECTIONS } from "../lib/wheelData";
import DarkNavbar from "../components/module1/DarkNavbar";
import DarkWheelSection from "../components/module1/DarkWheelSection";
import DarkFooter from "../components/module1/DarkFooter";
import GuidanceContent from "../components/shared/GuidanceContent";

const SECTION_IDS = ["life-balance", "relationship", "financial", "personal-growth", "health", "family", "work"];

export default function Module1() {
  const [activeTab, setActiveTab] = useState("life-balance");
  const [showGuidance, setShowGuidance] = useState(true);
  const [userName, setUserName] = useState("");
  const [userDate, setUserDate] = useState(new Date().toISOString().split("T")[0]);

  const activeSection = WHEEL_SECTIONS.find((s) => s.id === activeTab);

  const handleUserInfoChange = (field, value) => {
    if (field === "name") setUserName(value);
    if (field === "date") setUserDate(value);
  };

  return (
    <div className="min-h-screen bg-[#0a0f1e] text-white">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(104,190,69,0.06),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(104,190,69,0.03),transparent_50%)]" />
      </div>

      <div className="relative z-10">
        <DarkNavbar
          sections={WHEEL_SECTIONS}
          activeTab={activeTab}
          onTabChange={(id) => { setActiveTab(id); setShowGuidance(false); }}
          onGuidanceClick={() => setShowGuidance(true)}
          isGuidance={showGuidance}
        />

        {!showGuidance && activeTab === "life-balance" && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-2">
            <div className="text-center space-y-4">
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
                <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 bg-clip-text text-transparent">
                  Your Life
                </span>
                <span className="text-white">, Visualized</span>
              </h1>
              <p className="font-body text-base md:text-lg text-white/40 max-w-2xl mx-auto">
                Discover imbalances, set meaningful goals, and track your personal growth
                across every dimension of your life.
              </p>
              {userName && (
                <p className="font-heading text-sm text-amber-400/70">
                  Welcome, {userName}
                </p>
              )}
            </div>
          </div>
        )}

        {showGuidance ? (
          <GuidanceContent variant="dark" onStart={() => { setShowGuidance(false); setActiveTab("life-balance"); }} />
        ) : (
          <DarkWheelSection
            key={activeTab}
            section={activeSection}
            userName={userName}
            userDate={userDate}
            onUserInfoChange={handleUserInfoChange}
          />
        )}

        {!showGuidance && (() => {
          const idx = SECTION_IDS.indexOf(activeTab);
          const isFirst = idx === 0;
          const isLast = idx === SECTION_IDS.length - 1;
          return (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-10 flex items-center justify-between gap-4">
              <button
                disabled={isFirst}
                onClick={() => setActiveTab(SECTION_IDS[idx - 1])}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-heading text-sm font-medium border border-white/10 text-white/60 hover:text-white hover:bg-white/[0.06] transition-all disabled:opacity-30 disabled:cursor-not-allowed"
              >
                &larr; Previous
              </button>
              {!isLast && (
                <button
                  onClick={() => setActiveTab(SECTION_IDS[idx + 1])}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-heading text-sm font-medium bg-[#68BE45] text-white hover:bg-[#5aab39] shadow-md shadow-green-900/30 transition-all"
                >
                  Next &rarr;
                </button>
              )}
            </div>
          );
        })()}

        <DarkFooter />
      </div>
    </div>
  );
}
