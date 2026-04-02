import { motion } from "framer-motion";
import { Lightbulb, Target, PenLine, BarChart3, ArrowRight } from "lucide-react";

const steps = [
  {
    icon: PenLine,
    title: "1. Enter Your Scores",
    desc: "Rate each category from 1 to 10 based on where you currently stand. Be honest with yourself - this is your personal assessment.",
  },
  {
    icon: Target,
    title: "2. Set Your Targets",
    desc: "Define your ideal score for each category. The target defaults to 10, but you can set a realistic goal (e.g., 8 or 9).",
  },
  {
    icon: BarChart3,
    title: "3. Watch the Wheel",
    desc: "The radar wheel instantly adapts to your scores, showing the shape of your life balance visually. Compare it with the target outline.",
  },
  {
    icon: Lightbulb,
    title: "4. Add Notes & Actions",
    desc: "For each area, write specific actions you plan to take to improve your score. Be specific and actionable.",
  },
];

export default function GuidanceContent({ variant = "light", onStart }) {
  const isDark = variant === "dark";

  return (
    <div className={`max-w-4xl mx-auto space-y-10 py-8 px-4 ${isDark ? "text-white/90" : ""}`}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center space-y-3"
      >
        <h2 className="font-display text-3xl md:text-4xl font-bold">How to Use This Tool</h2>
        <p className={`font-body text-base max-w-2xl mx-auto ${isDark ? "text-white/60" : "text-muted-foreground"}`}>
          The Life Balance Wheel helps you visualize and improve different areas of your life.
          Follow these simple steps to get the most out of it.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6">
        {steps.map((step, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 + i * 0.1 }}
            className={`rounded-xl p-6 border ${isDark
              ? "bg-white/[0.04] border-white/10"
              : "bg-card border-border shadow-sm"
            }`}
          >
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 ${isDark ? "bg-white/10" : "bg-primary/10"}`}>
              <step.icon className={`w-5 h-5 ${isDark ? "text-[#68BE45]" : "text-primary"}`} />
            </div>
            <h3 className="font-heading font-semibold text-lg mb-2">{step.title}</h3>
            <p className={`font-body text-sm leading-relaxed ${isDark ? "text-white/60" : "text-muted-foreground"}`}>
              {step.desc}
            </p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.5 }}
        className={`rounded-xl p-6 border ${isDark ? "bg-white/[0.04] border-white/10" : "bg-card border-border shadow-sm"}`}
      >
        <h3 className="font-heading font-semibold text-lg mb-3">Tips for Best Results</h3>
        <ul className={`space-y-2 font-body text-sm ${isDark ? "text-white/60" : "text-muted-foreground"}`}>
          <li className="flex gap-2"><span className="text-primary">&bull;</span> Review each wheel section independently for a detailed analysis.</li>
          <li className="flex gap-2"><span className="text-primary">&bull;</span> Revisit your scores monthly to track progress over time.</li>
          <li className="flex gap-2"><span className="text-primary">&bull;</span> Focus on 2-3 areas at a time for meaningful improvement.</li>
          <li className="flex gap-2"><span className="text-primary">&bull;</span> Use the Notes column to write SMART goals (Specific, Measurable, Achievable, Relevant, Time-bound).</li>
          <li className="flex gap-2"><span className="text-primary">&bull;</span> Share your wheel with a coach or accountability partner.</li>
        </ul>

        {onStart && (
          <div className="mt-6 flex justify-center">
            <button
              onClick={onStart}
              className="inline-flex items-center gap-2 px-8 py-3 rounded-xl font-heading font-semibold text-sm text-white bg-[#68BE45] hover:bg-[#5aab39] shadow-md shadow-green-200/50 transition-all hover:scale-105 active:scale-95"
            >
              <ArrowRight className="w-4 h-4" />
              Start Assessment
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
