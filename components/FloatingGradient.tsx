"use client"

import { motion } from "framer-motion"

export default function FloatingGradient() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">

      {/* TOP */}
      <motion.div
        animate={{
          x: [0, 100, 0],
          y: [0, 50, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute left-[-10%] top-[-10%] h-[500px] w-[500px] rounded-full bg-violet-600/20 blur-[140px]"
      />

      {/* CENTER */}
      <motion.div
        animate={{
          x: [0, -80, 0],
          y: [0, -40, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute right-[-10%] top-[20%] h-[450px] w-[450px] rounded-full bg-blue-600/20 blur-[140px]"
      />

      {/* BOTTOM */}
      <motion.div
        animate={{
          x: [0, 50, 0],
          y: [0, -60, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-[-10%] left-[30%] h-[400px] w-[400px] rounded-full bg-cyan-500/10 blur-[140px]"
      />

    </div>
  )
}