import { useState } from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import RadarWheel from "../shared/RadarWheel";
import WheelLegend from "../shared/WheelLegend";
import ScoreTable from "../shared/ScoreTable";
import { createInitialScores } from "../../lib/wheelData";

export default function DarkWheelSection({ section, userName, userDate, onUserInfoChange }) {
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
        <motion.h2
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display text-2xl md:text-3xl font-bold text-white"
        >
          {section.name}
        </motion.h2>
        <div className="flex items-center gap-3">
          <div className="h-1 w-12 rounded-full" style={{ background: `linear-gradient(to right, ${section.accentColor}, transparent)` }} />
          <p className="font-body text-sm text-white/40">
            Rate each area and visualize your balance
          </p>
        </div>
      </div>

      {section.showUserInfo && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-wrap gap-4"
        >
          <div className="flex-1 min-w-[200px]">
            <label className="block font-heading text-xs font-medium text-white/40 uppercase tracking-wider mb-2">Your Name</label>
            <Input
              value={userName}
              onChange={(e) => onUserInfoChange?.("name", e.target.value)}
              placeholder="Enter your name..."
              className="bg-white/[0.04] border-white/10 text-white placeholder:text-white/20 font-body h-11 rounded-xl"
            />
          </div>
          <div className="w-48">
            <label className="block font-heading text-xs font-medium text-white/40 uppercase tracking-wider mb-2">Date</label>
            <Input
              type="date"
              value={userDate}
              onChange={(e) => onUserInfoChange?.("date", e.target.value)}
              className="bg-white/[0.04] border-white/10 text-white font-body h-11 rounded-xl"
            />
          </div>
        </motion.div>
      )}

      <div className="flex items-center gap-3">
        <div className="px-4 py-2 rounded-xl bg-white/[0.04] border border-white/10">
          <span className="font-heading text-xs text-white/40 uppercase tracking-wider">Average Score</span>
          <p className="font-display text-2xl font-bold" style={{ color: section.accentColor }}>{avgScore}</p>
        </div>
        <div className="px-4 py-2 rounded-xl bg-white/[0.04] border border-white/10">
          <span className="font-heading text-xs text-white/40 uppercase tracking-wider">Areas Rated</span>
          <p className="font-display text-2xl font-bold text-white">{scores.filter((s) => s > 0).length}<span className="text-white/30 text-lg">/{section.categories.length}</span></p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 items-start">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-6 backdrop-blur-sm"
        >
          <RadarWheel
            categories={section.categories}
            scores={scores}
            targets={targets}
            accentColor={section.accentColor}
            accentColorLight={section.accentColorLight}
            targetColor={section.targetColor}
            darkMode
          />
          <WheelLegend
            accentColor={section.accentColor}
            targetColor={section.targetColor}
            variant="dark"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="bg-white/[0.03] border border-white/[0.06] rounded-2xl overflow-hidden backdrop-blur-sm"
        >
          <ScoreTable
            data={data}
            colorScheme={section.colorScheme}
            onChange={handleChange}
            variant="dark"
          />
        </motion.div>
      </div>
    </motion.div>
  );
}
