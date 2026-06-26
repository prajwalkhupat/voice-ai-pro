import { motion } from "framer-motion";
import { MessageSquareText } from "lucide-react";

export default function TranscriptCard({ transcript }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mt-10"
    >
      {/* Card */}
      <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6">

        {/* Heading */}
        <div className="flex items-center gap-3 mb-4">

          <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center">

            <MessageSquareText
              size={20}
              className="text-cyan-400"
            />

          </div>

          <div className="text-left">

            <h3 className="text-lg font-semibold text-white">
              Transcript
            </h3>

            <p className="text-sm text-slate-400">
              Your spoken sentence
            </p>

          </div>

        </div>

        {/* Transcript Content */}
        {transcript ? (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-slate-200 text-lg leading-8 text-left"
          >
            "{transcript}"
          </motion.p>
        ) : (
          <div className="py-8 text-center text-slate-500">
            🎤 Start speaking to see your transcript here...
          </div>
        )}

      </div>
    </motion.div>
  );
}