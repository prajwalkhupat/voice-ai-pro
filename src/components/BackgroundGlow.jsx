import { motion } from "framer-motion";

export default function BackgroundGlow() {
  return (
    <>
      {/* Top Left Glow */}
      <motion.div
        animate={{
          x: [0, 40, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute
          top-0
          left-0
          w-96
          h-96
          rounded-full
          bg-cyan-500/20
          blur-[120px]
        "
      />

      {/* Bottom Right Glow */}
      <motion.div
        animate={{
          x: [0, -50, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute
          bottom-0
          right-0
          w-[500px]
          h-[500px]
          rounded-full
          bg-purple-600/20
          blur-[140px]
        "
      />

      {/* Center Blue Glow */}
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute
          left-1/2
          top-1/2
          -translate-x-1/2
          -translate-y-1/2
          w-[320px]
          h-[320px]
          rounded-full
          bg-blue-500/10
          blur-[100px]
        "
      />
    </>
  );
}