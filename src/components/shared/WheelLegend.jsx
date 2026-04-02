export default function WheelLegend({ accentColor, targetColor, variant = "light" }) {
  const isDark = variant === "dark";

  return (
    <div className="flex items-center justify-center gap-6 mt-4">
      <div className="flex items-center gap-2">
        <div className="w-8 h-1 rounded-full" style={{ backgroundColor: accentColor }} />
        <span className={`text-xs font-body font-medium ${isDark ? "text-white/60" : "text-muted-foreground"}`}>
          Your Score
        </span>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-8 h-1 rounded-full border border-dashed" style={{ borderColor: targetColor }} />
        <span className={`text-xs font-body font-medium ${isDark ? "text-white/60" : "text-muted-foreground"}`}>
          Target
        </span>
      </div>
    </div>
  );
}
