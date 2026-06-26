import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export default function Header() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      className="text-center mb-12"
    >
      {/* Badge */}
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-6">

        <Sparkles size={16} className="text-cyan-400" />

        <span className="text-cyan-300 text-sm font-medium">
          AI Powered Voice Assistant
        </span>

      </div>

      {/* Main Title */}
      <h1 className="text-5xl md:text-6xl font-black leading-tight">

        <span className="text-white">
          Voice
        </span>

        <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
          AI
        </span>

      </h1>

      {/* Subtitle */}
      <p className="mt-6 text-slate-400 text-lg max-w-2xl mx-auto leading-8">

        Speak naturally, extract keywords and replay them using
        browser speech APIs with a beautiful modern interface.

      </p>
    </motion.div>
  );
}