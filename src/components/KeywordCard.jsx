import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export default function KeywordCard({ keywords }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="mt-10"
    >
      {/* Card */}
      <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6">

        {/* Heading */}
        <div className="flex items-center gap-3 mb-6">

          <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center">
            <Sparkles
              size={20}
              className="text-purple-400"
            />
          </div>

          <div className="text-left">
            <h3 className="text-lg font-semibold text-white">
              Extracted Keywords
            </h3>

            <p className="text-sm text-slate-400">
              Important words from your speech
            </p>
          </div>

        </div>

        {/* No Keywords */}
        {keywords.length === 0 ? (
          <div className="py-8 text-center text-slate-500">
            ✨ Keywords will appear here after you speak...
          </div>
        ) : (
          <div className="flex flex-wrap gap-4">

            {keywords.map((word, index) => (
              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  scale: 0.5,
                  y: 20,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  y: 0,
                }}
                transition={{
                  delay: index * 0.12,
                  duration: 0.4,
                }}
                whileHover={{
                  scale: 1.08,
                  y: -4,
                }}
                className="
                  px-5
                  py-3
                  rounded-full
                  bg-gradient-to-r
                  from-cyan-500
                  via-blue-500
                  to-purple-600
                  text-white
                  font-semibold
                  shadow-lg
                  cursor-pointer
                  transition-all
                "
              >
                #{word}
              </motion.div>
            ))}

          </div>
        )}

      </div>
    </motion.div>
  );
}