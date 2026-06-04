"use client"

import { motion } from "framer-motion"

import {
  FaReact,
  FaLaravel
} from "react-icons/fa"

import {
  SiNextdotjs,
  SiTailwindcss
} from "react-icons/si"

export default function CTA() {
  return (
    <section className="relative overflow-hidden px-8 py-32">

      {/* BACKGROUND GLOW */}
      <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/20 blur-[150px]" />

      {/* FLOATING ICONS */}
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{
          duration: 4,
          repeat: Infinity,
        }}
        className="absolute left-[10%] top-[20%] hidden rounded-3xl border dark:border-white/10 border-black/10 dark:bg-white/5 bg-white/70 p-5 backdrop-blur-xl md:block"
      >
        <FaReact className="text-5xl text-cyan-400" />
      </motion.div>

      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{
          duration: 5,
          repeat: Infinity,
        }}
        className="absolute right-[10%] top-[25%] hidden rounded-3xl border dark:border-white/10 border-black/10 dark:bg-white/5 bg-white/70 p-5 backdrop-blur-xl md:block"
      >
        <SiNextdotjs className="text-5xl text-white" />
      </motion.div>

      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{
          duration: 6,
          repeat: Infinity,
        }}
        className="absolute bottom-[15%] left-[15%] hidden rounded-3xl border dark:border-white/10 border-black/10 dark:bg-white/5 bg-white/70 p-5 backdrop-blur-xl md:block"
      >
        <FaLaravel className="text-5xl text-red-500" />
      </motion.div>

      <motion.div
        animate={{ y: [0, 15, 0] }}
        transition={{
          duration: 5,
          repeat: Infinity,
        }}
        className="absolute bottom-[10%] right-[15%] hidden rounded-3xl border dark:border-white/10 border-black/10 dark:bg-white/5 bg-white/70 p-5 backdrop-blur-xl md:block"
      >
        <SiTailwindcss className="text-5xl text-sky-400" />
      </motion.div>

      {/* MAIN CARD */}
      <motion.div
        initial={{
          opacity: 0,
          y: 40,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.8,
        }}
        className="relative z-10 mx-auto max-w-5xl overflow-hidden rounded-[40px] border dark:border-white/10 border-black/10 dark:bg-white/5 bg-white/70 p-16 text-center backdrop-blur-2xl"
      >

        {/* TOP BADGE */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-5 py-2 text-sm text-violet-300">

          <div className="h-2 w-2 rounded-full bg-green-400" />

          Available For Freelance

        </div>

        {/* TITLE */}
        <h2 className="text-5xl font-extrabold leading-tight text-white md:text-6xl">

          Need a Modern
          <br />

          <span className="bg-gradient-to-r from-violet-500 to-blue-500 bg-clip-text text-transparent">
            Website?
          </span>

        </h2>

        {/* DESCRIPTION */}
        <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed dark:text-gray-400 text-gray-600">
          I help businesses and organizations build
          modern, fast, interactive, and premium digital
          experiences using the latest web technologies.
        </p>

        {/* BUTTON */}
        <motion.a
          whileHover={{
            scale: 1.05,
          }}
          whileTap={{
            scale: 0.95,
          }}
          href="mailto:bonnyalex@example.com"
          className="mt-10 inline-flex items-center gap-3 rounded-2xl bg-gradient-to-r from-violet-600 to-blue-600 px-10 py-5 font-semibold text-white shadow-[0_0_50px_rgba(139,92,246,0.8)] transition"
        >

          Hit The Email Below 🚀

        </motion.a>

        {/* MINI STATS */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">

          <div className="rounded-2xl border dark:border-white/10 border-black/10 bg-black/20 p-5">

            <h3 className="text-3xl font-bold text-white">
              10+
            </h3>

            <p className="mt-2 text-sm dark:text-gray-400 text-gray-600">
              Projects Completed
            </p>

          </div>

          <div className="rounded-2xl border dark:border-white/10 border-black/10 bg-black/20 p-5">

            <h3 className="text-3xl font-bold text-white">
              Modern
            </h3>

            <p className="mt-2 text-sm dark:text-gray-400 text-gray-600">
              UI/UX Design
            </p>

          </div>

          <div className="rounded-2xl border dark:border-white/10 border-black/10 bg-black/20 p-5">

            <h3 className="text-3xl font-bold text-white">
              Fast
            </h3>

            <p className="mt-2 text-sm dark:text-gray-400 text-gray-600">
              Performance Website
            </p>

          </div>

        </div>

      </motion.div>

    </section>
  )
}