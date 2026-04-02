export const WHEEL_SECTIONS = [
  {
    id: "life-balance",
    name: "Life Balance Wheel",
    tabLabel: "Life Balance",
    icon: "Compass",
    categories: [
      "Work", "Family", "Health", "Finance", "Growth",
      "Relationships", "Learning", "Hobbies", "Spirituality", "Environment",
    ],
    colorScheme: {
      low: { bg: "#FEE2E2", text: "#DC2626", border: "#FECACA" },
      mid: { bg: "#FEF9C3", text: "#CA8A04", border: "#FDE68A" },
      high: { bg: "#DCFCE7", text: "#16A34A", border: "#BBF7D0" },
    },
    accentColor: "#3B82F6",
    accentColorLight: "rgba(59,130,246,0.15)",
    targetColor: "#94A3B8",
    showUserInfo: true,
  },
  {
    id: "relationship",
    name: "Relationship Wheel",
    tabLabel: "Relationships",
    icon: "Heart",
    categories: [
      "Family Relationships", "Friendships", "Romantic Relationships",
      "Professional Networks", "Communication Skills", "Conflict Resolution",
      "Trust & Reliability", "Social Activities", "Support Systems",
      "Giving & Receiving Help",
    ],
    colorScheme: {
      low: { bg: "#FCE7F3", text: "#DB2777", border: "#FBCFE8" },
      mid: { bg: "#FFF7ED", text: "#EA580C", border: "#FED7AA" },
      high: { bg: "#F0FDF4", text: "#15803D", border: "#BBF7D0" },
    },
    accentColor: "#EC4899",
    accentColorLight: "rgba(236,72,153,0.15)",
    targetColor: "#9CA3AF",
  },
  {
    id: "financial",
    name: "Financial Stability",
    tabLabel: "Finance",
    icon: "TrendingUp",
    categories: [
      "Income Sources", "Budgeting Skills", "Saving & Investments",
      "Debt Management", "Emergency Fund", "Financial Knowledge",
      "Business Growth", "Financial Ind. Goals", "Spending Habits",
      "Long-term Planning",
    ],
    colorScheme: {
      low: { bg: "#FEF2F2", text: "#EF4444", border: "#FECACA" },
      mid: { bg: "#FFFBEB", text: "#D97706", border: "#FDE68A" },
      high: { bg: "#ECFDF5", text: "#059669", border: "#A7F3D0" },
    },
    accentColor: "#10B981",
    accentColorLight: "rgba(16,185,129,0.15)",
    targetColor: "#9CA3AF",
  },
  {
    id: "personal-growth",
    name: "Personal Growth",
    tabLabel: "Growth",
    icon: "Sparkles",
    categories: [
      "Self-Care", "Inner Peace", "Emotional Intelligence",
      "Satisfaction", "Resilience", "Mindset",
      "Self-Improvement", "Relaxation", "Discipline", "Confidence",
    ],
    colorScheme: {
      low: { bg: "#EDE9FE", text: "#7C3AED", border: "#DDD6FE" },
      mid: { bg: "#FEF3C7", text: "#B45309", border: "#FDE68A" },
      high: { bg: "#D1FAE5", text: "#047857", border: "#A7F3D0" },
    },
    accentColor: "#8B5CF6",
    accentColorLight: "rgba(139,92,246,0.15)",
    targetColor: "#9CA3AF",
  },
  {
    id: "health",
    name: "Health Wheel",
    tabLabel: "Health",
    icon: "Activity",
    categories: [
      "Strong Body", "Nutrition", "Restful Sleep",
      "Calm Mind", "Emotional Balance", "Vibrant Energy",
      "Stress Control", "Healthy Habits", "Pure Hydration", "Strong Immunity",
    ],
    colorScheme: {
      low: { bg: "#FFF1F2", text: "#E11D48", border: "#FECDD3" },
      mid: { bg: "#FFF7ED", text: "#C2410C", border: "#FFEDD5" },
      high: { bg: "#F0FDF4", text: "#15803D", border: "#DCFCE7" },
    },
    accentColor: "#EF4444",
    accentColorLight: "rgba(239,68,68,0.15)",
    targetColor: "#9CA3AF",
  },
  {
    id: "family",
    name: "Family Wheel",
    tabLabel: "Family",
    icon: "Users",
    categories: [
      "Love & Connection", "Trust & Honesty", "Quality Time",
      "Communication", "Support & Care", "Respect",
      "Shared Values", "Togetherness", "Fun & Memories", "Growth as a Family",
    ],
    colorScheme: {
      low: { bg: "#FEF2F2", text: "#DC2626", border: "#FECACA" },
      mid: { bg: "#FEF9C3", text: "#A16207", border: "#FDE68A" },
      high: { bg: "#CFFAFE", text: "#0891B2", border: "#A5F3FC" },
    },
    accentColor: "#F59E0B",
    accentColorLight: "rgba(245,158,11,0.15)",
    targetColor: "#9CA3AF",
  },
  {
    id: "work",
    name: "Work Wheel",
    tabLabel: "Work",
    icon: "Briefcase",
    categories: [
      "Purpose & Passion", "Clear Goals", "Skill Growth",
      "Teamwork", "Continuous Learning", "Effective Communication",
      "Work-Life Balance", "Leadership", "Focus", "Achievement",
    ],
    colorScheme: {
      low: { bg: "#EFF6FF", text: "#2563EB", border: "#BFDBFE" },
      mid: { bg: "#FDF4FF", text: "#A855F7", border: "#E9D5FF" },
      high: { bg: "#F0FDFA", text: "#0D9488", border: "#CCFBF1" },
    },
    accentColor: "#6366F1",
    accentColorLight: "rgba(99,102,241,0.15)",
    targetColor: "#9CA3AF",
  },
];

export function getScoreColor(score, colorScheme) {
  if (score === 0 || score === null || score === undefined) return null;
  if (score < 5) return colorScheme.low;
  if (score <= 7) return colorScheme.mid;
  return colorScheme.high;
}

export function createInitialScores(categories) {
  return categories.map((cat) => ({
    category: cat,
    score: 0,
    target: 10,
    notes: "",
  }));
}
