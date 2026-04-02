import { motion } from "framer-motion";
import { Moon, Sun, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import EnableGLogo from "../components/shared/EnableGLogo";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#edf8e8] via-[#f7fff3] to-[#dff0d6] flex items-center justify-center p-4 overflow-hidden relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#68BE45]/14 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#68BE45]/10 rounded-full blur-3xl" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#68BE45]/20 to-transparent" />
      </div>

      <div className="relative z-10 max-w-5xl w-full space-y-16">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center space-y-4"
        >
          <div className="flex justify-center mb-6">
            <EnableGLogo size={140} />
          </div>
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-slate-900 tracking-tight">
            Life Balance
            <br />
            <span className="bg-gradient-to-r from-[#68BE45] via-[#7DD45A] to-[#56A836] bg-clip-text text-transparent">
              Assessment Tool
            </span>
          </h1>
          <p className="font-body text-lg text-slate-500 max-w-xl mx-auto">
            Choose your preferred design module to begin your life balance journey
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Link to="/module-1" className="group block">
              <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-br from-[#0a0f1e] to-[#111827] p-8 md:p-10 transition-all duration-500 hover:border-amber-400/30 hover:shadow-2xl hover:shadow-amber-500/10 hover:-translate-y-1">
                <div className="absolute top-0 right-0 w-40 h-40 bg-amber-500/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                <div className="relative z-10 space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#68BE45] to-[#4A9630] flex items-center justify-center shadow-lg shadow-green-500/20">
                      <Moon className="w-6 h-6 text-[#0a0f1e]" />
                    </div>
                    <span className="font-heading text-xs font-bold text-[#68BE45]/60 uppercase tracking-widest">Module 1</span>
                  </div>

                  <div className="space-y-3">
                    <h2 className="font-display text-2xl md:text-3xl font-bold text-white">
                      Dark Luxury
                    </h2>
                    <p className="font-body text-sm text-white/40 leading-relaxed">
                      An elegant dark interface with gold accents, glassmorphism effects, and a sophisticated premium feel. Perfect for focused, immersive use.
                    </p>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex gap-2">
                      <div className="w-6 h-6 rounded-full bg-[#0a0f1e] border-2 border-white/10" />
                      <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#68BE45] to-[#4A9630]" />
                      <div className="w-6 h-6 rounded-full bg-slate-600" />
                    </div>
                    <div className="flex-1" />
                    <div className="flex items-center gap-2 text-[#68BE45] font-heading text-sm font-medium group-hover:gap-3 transition-all">
                      Launch <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
          >
            <Link to="/module-2" className="group block">
              <div className="relative rounded-3xl overflow-hidden border border-[#68BE45]/15 bg-gradient-to-br from-white to-[#eef8e9] p-8 md:p-10 transition-all duration-500 hover:border-[#68BE45]/35 hover:shadow-2xl hover:shadow-green-200/50 hover:-translate-y-1">
                <div className="absolute top-0 right-0 w-40 h-40 bg-[#68BE45]/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                <div className="relative z-10 space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#68BE45] to-[#4A9630] flex items-center justify-center shadow-lg shadow-green-500/20">
                      <Sun className="w-6 h-6 text-white" />
                    </div>
                    <span className="font-heading text-xs font-bold text-[#68BE45]/70 uppercase tracking-widest">Module 2</span>
                  </div>

                  <div className="space-y-3">
                    <h2 className="font-display text-2xl md:text-3xl font-bold text-slate-900">
                      Light Modern
                    </h2>
                    <p className="font-body text-sm text-slate-500 leading-relaxed">
                      A clean, airy interface with vibrant gradients, soft shadows, and a refreshing modern design. Ideal for clarity and readability.
                    </p>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex gap-2">
                      <div className="w-6 h-6 rounded-full bg-white border-2 border-white/20" />
                      <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#68BE45] to-[#4A9630]" />
                      <div className="w-6 h-6 rounded-full bg-slate-200" />
                    </div>
                    <div className="flex-1" />
                    <div className="flex items-center gap-2 text-[#68BE45] font-heading text-sm font-medium group-hover:gap-3 transition-all">
                      Launch <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center font-body text-xs text-slate-400"
        >
          Both modules contain all 7 life balance sections with interactive wheels and scoring tables
        </motion.p>
      </div>
    </div>
  );
}
