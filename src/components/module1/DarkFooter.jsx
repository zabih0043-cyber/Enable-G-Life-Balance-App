import { Heart } from "lucide-react";
import EnableGLogo from "../shared/EnableGLogo";

export default function DarkFooter() {
  return (
    <footer className="border-t border-white/[0.06] bg-[#060a16] mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <EnableGLogo size={90} darkMode={true} />
          <p className="font-body text-xs text-white/30 flex items-center gap-1.5">
            Crafted with <Heart className="w-3 h-3 text-[#68BE45]" /> for a balanced life
          </p>
          <p className="font-body text-xs text-white/20">
            &copy; {new Date().getFullYear()} Enable G. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
