import { useState } from "react";
import { WHEEL_SECTIONS } from "../lib/wheelData";
import LightNavbar from "../components/module2/LightNavbar";
import LightWheelSection from "../components/module2/LightWheelSection";
import LightFooter from "../components/module2/LightFooter";
import GuidanceContent from "../components/shared/GuidanceContent";

const SECTION_IDS = ["life-balance", "relationship", "financial", "personal-growth", "health", "family", "work"];

export default function Module2() {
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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50/30">
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-green-100/40 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-green-100/20 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10">
        <LightNavbar
          sections={WHEEL_SECTIONS}
          activeTab={activeTab}
          onTabChange={(id) => { setActiveTab(id); setShowGuidance(false); }}
          onGuidanceClick={() => setShowGuidance(true)}
          isGuidance={showGuidance}
        />

        {!showGuidance && activeTab === "life-balance" && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-2">
            <div className="text-center space-y-4">
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900">
                Your Life,{" "}
                <span className="bg-gradient-to-r from-[#68BE45] via-[#7DD45A] to-[#56A836] bg-clip-text text-transparent">
                  Visualized
                </span>
              </h1>
              <p className="font-body text-base md:text-lg text-slate-400 max-w-2xl mx-auto">
                Discover imbalances, set meaningful goals, and track your personal growth
                across every dimension of your life.
              </p>
              {userName && (
                <p className="font-heading text-sm text-[#68BE45]/70">
                  Welcome, {userName}
                </p>
              )}
            </div>
          </div>
        )}

        {showGuidance ? (
          <GuidanceContent variant="light" onStart={() => { setShowGuidance(false); setActiveTab("life-balance"); }} />
        ) : (
          <LightWheelSection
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
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-heading text-sm font-medium border border-slate-200 text-slate-500 hover:text-slate-800 hover:bg-slate-50 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
              >
                &larr; Previous
              </button>
              {!isLast && (
                <button
                  onClick={() => setActiveTab(SECTION_IDS[idx + 1])}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-heading text-sm font-medium bg-[#68BE45] text-white hover:bg-[#5aab39] shadow-md shadow-green-200/50 transition-all"
                >
                  Next &rarr;
                </button>
              )}
            </div>
          );
        })()}

        <LightFooter />
      </div>
    </div>
  );
}
