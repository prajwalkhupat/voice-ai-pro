import { motion } from "framer-motion";
import { Mic } from "lucide-react";

export default function AudioVisualizer({ isListening }) {
  return (
    <div className="flex flex-col items-center justify-center my-14">
      {/* =========================
          AI Orb
      ========================== */}
      <div className="relative flex items-center justify-center">

        {/* Pulse Ring 1 */}
        {isListening && (
          <motion.div
            animate={{
              scale: [1, 1.4, 1],
              opacity: [0.6, 0, 0.6],
            }}
            transition={{
              repeat: Infinity,
              duration: 2,
            }}
            className="absolute w-72 h-72 rounded-full border border-cyan-400/40"
          />
        )}

        {/* Pulse Ring 2 */}
        {isListening && (
          <motion.div
            animate={{
              scale: [1.2, 1.7, 1.2],
              opacity: [0.5, 0, 0.5],
            }}
            transition={{
              repeat: Infinity,
              duration: 2,
              delay: 0.5,
            }}
            className="absolute w-72 h-72 rounded-full border border-blue-400/30"
          />
        )}

        {/* Glow */}
        <motion.div
          animate={
            isListening
              ? {
                  scale: [1, 1.08, 1],
                }
              : {
                  scale: 1,
                }
          }
          transition={{
            repeat: Infinity,
            duration: 2,
          }}
          className="
            absolute
            w-64
            h-64
            rounded-full
            bg-cyan-500/20
            blur-3xl
          "
        />

        {/* Main Orb */}
        <motion.div
          animate={
            isListening
              ? {
                  scale: [1, 1.06, 1],
                  rotate: [0, 2, -2, 0],
                }
              : {}
          }
          transition={{
            repeat: Infinity,
            duration: 3,
          }}
          className="
            relative
            w-56
            h-56
            rounded-full
            bg-gradient-to-br
            from-cyan-400
            via-blue-500
            to-purple-600
            shadow-[0_0_80px_rgba(34,211,238,0.45)]
            flex
            items-center
            justify-center
          "
        >
          {/* Inner Circle */}
          <div
            className="
              w-44
              h-44
              rounded-full
              bg-[#07111f]
              border
              border-white/10
              flex
              items-center
              justify-center
            "
          >
            <Mic
              size={70}
              className={`transition-all duration-300 ${
                isListening
                  ? "text-cyan-400"
                  : "text-white"
              }`}
            />
          </div>
        </motion.div>
      </div>

      {/* =========================
          Status
      ========================== */}

      <motion.h2
        animate={
          isListening
            ? { opacity: [1, 0.5, 1] }
            : {}
        }
        transition={{
          repeat: Infinity,
          duration: 1.5,
        }}
        className="mt-10 text-2xl font-bold text-white"
      >
        {isListening ? "Listening..." : "Ready to Listen"}
      </motion.h2>

      <p className="text-slate-400 mt-2 text-center">
        {isListening
          ? "Speak naturally into your microphone"
          : "Click the button below to start speaking"}
      </p>

      {/* =========================
          Equalizer
      ========================== */}

      <div className="flex items-end gap-2 mt-8 h-12">
        {[18, 34, 24, 42, 28, 36, 22].map((height, index) => (
          <motion.div
            key={index}
            animate={
              isListening
                ? {
                    height: [
                      height,
                      height + 20,
                      height - 8,
                      height,
                    ],
                  }
                : {
                    height: 12,
                  }
            }
            transition={{
              repeat: Infinity,
              duration: 0.8,
              delay: index * 0.08,
            }}
            className="
              w-2
              rounded-full
              bg-gradient-to-t
              from-cyan-400
              to-blue-500
            "
          />
        ))}
      </div>
    </div>
  );
}