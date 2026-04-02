import { motion } from "framer-motion";
import { getScoreColor } from "../../lib/wheelData";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function ScoreTable({
  data,
  colorScheme,
  onChange,
  variant = "light",
}) {
  const isDark = variant === "dark";

  const handleScoreChange = (index, value) => {
    const num = parseInt(value) || 0;
    const clamped = Math.min(10, Math.max(0, num));
    onChange(index, "score", clamped);
  };

  const handleTargetChange = (index, value) => {
    const num = parseInt(value) || 0;
    const clamped = Math.min(10, Math.max(0, num));
    onChange(index, "target", clamped);
  };

  const handleNotesChange = (index, value) => {
    onChange(index, "notes", value);
  };

  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className={isDark
            ? "bg-white/5 border-b border-white/10"
            : "bg-muted/50 border-b border-border"
          }>
            <th className={`text-left py-3 px-4 font-heading font-semibold text-xs uppercase tracking-wider ${isDark ? "text-white/60" : "text-muted-foreground"}`}>Category</th>
            <th className={`text-center py-3 px-3 font-heading font-semibold text-xs uppercase tracking-wider w-20 ${isDark ? "text-white/60" : "text-muted-foreground"}`}>Score</th>
            <th className={`text-center py-3 px-3 font-heading font-semibold text-xs uppercase tracking-wider w-20 ${isDark ? "text-white/60" : "text-muted-foreground"}`}>Target</th>
            <th className={`text-left py-3 px-4 font-heading font-semibold text-xs uppercase tracking-wider ${isDark ? "text-white/60" : "text-muted-foreground"}`}>Notes / Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => {
            const scoreColors = getScoreColor(row.score, colorScheme);
            return (
              <motion.tr
                key={i}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
                className={`border-b transition-colors ${isDark
                  ? "border-white/5 hover:bg-white/[0.03]"
                  : "border-border/50 hover:bg-muted/30"
                }`}
              >
                <td className={`py-3 px-4 font-body text-sm font-medium ${isDark ? "text-white/90" : "text-foreground"}`}>
                  {row.category}
                </td>
                <td className="py-2 px-2 text-center">
                  <div className="flex justify-center">
                    <Input
                      type="number"
                      min={0}
                      max={10}
                      value={row.score || ""}
                      onChange={(e) => handleScoreChange(i, e.target.value)}
                      placeholder="0"
                      className="w-16 h-9 text-center font-heading font-bold text-sm rounded-lg transition-all duration-300"
                      style={scoreColors ? {
                        backgroundColor: scoreColors.bg,
                        color: scoreColors.text,
                        borderColor: scoreColors.border,
                      } : isDark ? {
                        backgroundColor: "rgba(255,255,255,0.05)",
                        color: "rgba(255,255,255,0.4)",
                        borderColor: "rgba(255,255,255,0.1)",
                      } : {}}
                    />
                  </div>
                </td>
                <td className="py-2 px-2 text-center">
                  <div className="flex justify-center">
                    <Input
                      type="number"
                      min={0}
                      max={10}
                      value={row.target || ""}
                      onChange={(e) => handleTargetChange(i, e.target.value)}
                      placeholder="10"
                      className={`w-16 h-9 text-center font-heading font-medium text-sm rounded-lg ${isDark ? "bg-white/5 border-white/10 text-white/70" : ""}`}
                    />
                  </div>
                </td>
                <td className="py-2 px-3">
                  <Textarea
                    value={row.notes}
                    onChange={(e) => handleNotesChange(i, e.target.value)}
                    placeholder="Add notes or actions..."
                    rows={1}
                    className={`min-h-[36px] resize-none font-body text-sm rounded-lg ${isDark ? "bg-white/5 border-white/10 text-white/80 placeholder:text-white/20" : "placeholder:text-muted-foreground/40"}`}
                  />
                </td>
              </motion.tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
