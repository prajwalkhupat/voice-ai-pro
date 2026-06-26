import { motion } from "framer-motion";

export default function VoiceCard({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.6,
        ease: "easeOut",
      }}
      className="
        relative
        w-full
        max-w-5xl
        rounded-[32px]
        border
        border-white/10
        bg-white/5
        backdrop-blur-2xl
        shadow-[0_20px_80px_rgba(0,0,0,0.45)]
        overflow-hidden
      "
    >
      {/* Top Gradient Line */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500" />

      {/* Decorative Glow */}
      <div className="absolute -top-28 -right-24 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl" />
      <div className="absolute -bottom-28 -left-24 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl" />

      {/* Card Content */}
      <div className="relative z-10 p-8 md:p-12">
        {children}
      </div>
    </motion.div>
  );
}