import { useState } from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import RadarWheel from "../shared/RadarWheel";
import WheelLegend from "../shared/WheelLegend";
import ScoreTable from "../shared/ScoreTable";
import { createInitialScores } from "../../lib/wheelData";

export default function LightWheelSection({ section, userName, userDate, onUserInfoChange }) {
  const [data, setData] = useState(() => createInitialScores(section.categories));

  const handleChange = (index, field, value) => {
    setData((prev) => {
      const next = [...prev];
      next[index] = { ...next[index], [field]: value };
      return next;
    });
  };

  const scores = data.map((d) => d.score);
  const targets = data.map((d) => d.target);
  const avgScore = scores.filter((s) => s > 0).length > 0
    ? (scores.reduce((a, b) => a + b, 0) / scores.filter((s) => s > 0).length).toFixed(1)
    : "-";

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8"
    >
      <div className="space-y-2">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3"
        >
          <div className="w-2 h-8 rounded-full" style={{ backgroundColor: section.accentColor }} />
          <h2 className="font-display text-2xl md:text-3xl font-bold text-slate-900">
            {section.name}
          </h2>
        </motion.div>
        <p className="font-body text-sm text-slate-400 ml-5">
          Assess and visualize your balance in this area
        </p>
      </div>

      {section.showUserInfo && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-wrap gap-4 p-5 bg-gradient-to-r from-green-50/80 to-emerald-50/50 rounded-2xl border border-green-100/50"
        >
          <div className="flex-1 min-w-[200px]">
            <label className="block font-heading text-xs font-semibold text-[#68BE45] uppercase tracking-wider mb-2">Your Name</label>
            <Input
              value={userName}
              onChange={(e) => onUserInfoChange?.("name", e.target.value)}
              placeholder="Enter your name..."
              className="bg-white border-green-100 text-slate-800 placeholder:text-slate-300 font-body h-11 rounded-xl shadow-sm"
            />
          </div>
          <div className="w-48">
            <label className="block font-heading text-xs font-semibold text-[#68BE45] uppercase tracking-wider mb-2">Date</label>
            <Input
              type="date"
              value={userDate}
              onChange={(e) => onUserInfoChange?.("date", e.target.value)}
              className="bg-white border-green-100 text-slate-800 font-body h-11 rounded-xl shadow-sm"
            />
          </div>
        </motion.div>
      )}

      <div className="flex items-center gap-4">
        <div className="px-5 py-3 rounded-2xl bg-white border border-slate-100 shadow-sm">
          <span className="font-heading text-[10px] text-slate-400 uppercase tracking-widest">Average</span>
          <p className="font-display text-2xl font-bold" style={{ color: section.accentColor }}>{avgScore}</p>
        </div>
        <div className="px-5 py-3 rounded-2xl bg-white border border-slate-100 shadow-sm">
          <span className="font-heading text-[10px] text-slate-400 uppercase tracking-widest">Rated</span>
          <p className="font-display text-2xl font-bold text-slate-800">{scores.filter((s) => s > 0).length}<span className="text-slate-300 text-lg">/{section.categories.length}</span></p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 items-start">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm shadow-slate-100/50"
        >
          <RadarWheel
            categories={section.categories}
            scores={scores}
            targets={targets}
            accentColor={section.accentColor}
            accentColorLight={section.accentColorLight}
            targetColor={section.targetColor}
            darkMode={false}
          />
          <WheelLegend
            accentColor={section.accentColor}
            targetColor={section.targetColor}
            variant="light"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-sm shadow-slate-100/50"
        >
          <ScoreTable
            data={data}
            colorScheme={section.colorScheme}
            onChange={handleChange}
            variant="light"
          />
        </motion.div>
      </div>
    </motion.div>
  );
}
