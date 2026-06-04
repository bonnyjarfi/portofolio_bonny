"use client"

import { motion } from "framer-motion"

export default function Loader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{
        delay: 2,
        duration: 1,
      }}
      className="pointer-events-none fixed inset-0 z-[99999] flex items-center justify-center bg-[#050816]"
    >

      <div className="text-center">

        {/* Glow Circle */}
        <div className="mx-auto mb-8 flex h-28 w-28 animate-pulse items-center justify-center rounded-full bg-gradient-to-r from-violet-600 to-blue-600 shadow-[0_0_80px_rgba(139,92,246,0.9)]">

          <h1 className="text-4xl font-extrabold text-white">
            BA
          </h1>

        </div>

        {/* Text */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-3xl font-bold text-white"
        >
          Bonny Alex
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-4 dark:text-gray-400 text-gray-600"
        >
          Loading Premium Portfolio...
        </motion.p>

      </div>

    </motion.div>
  )
}