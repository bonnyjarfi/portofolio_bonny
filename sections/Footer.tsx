"use client"

import {
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaFacebook
} from "react-icons/fa"

import { motion } from "framer-motion"

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t dark:border-white/10 border-black/10 bg-[#050816] px-8 py-16">

      {/* GLOW */}
      <div className="absolute left-1/2 top-0 h-[300px] w-[300px] -translate-x-1/2 rounded-full bg-violet-600/10 blur-[120px]" />

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center justify-between gap-10 md:flex-row">

        {/* LEFT */}
        <div>

          <h2 className="text-4xl font-extrabold text-white">

            Bonny
            <span className="bg-gradient-to-r from-violet-500 to-blue-500 bg-clip-text text-transparent">
              Alex 
            </span>

          </h2>

          <p className="mt-4 max-w-md leading-relaxed dark:text-gray-400 text-gray-600">
            Membangun pengalaman digital modern,
            futuristik, dan premium menggunakan
            teknologi web terbaru.
          </p>

        </div>

        {/* RIGHT */}
        <div className="flex flex-col items-center gap-6 md:items-end">

          {/* SOCIAL */}
          <div className="flex gap-4">

            <motion.a
              whileHover={{ y: -5 }}
              href="#"
              className="flex h-14 w-14 items-center justify-center rounded-2xl border dark:border-white/10 border-black/10 dark:bg-white/5 bg-white/70 text-white backdrop-blur-xl transition hover:text-violet-400"
            >
              <FaGithub size={22} />
            </motion.a>

            <motion.a
              whileHover={{ y: -5 }}
              href="#"
              className="flex h-14 w-14 items-center justify-center rounded-2xl border dark:border-white/10 border-black/10 dark:bg-white/5 bg-white/70 text-white backdrop-blur-xl transition hover:text-pink-400"
            >
              <FaInstagram size={22} />
            </motion.a>

            <motion.a
              whileHover={{ y: -5 }}
              href="#"
              className="flex h-14 w-14 items-center justify-center rounded-2xl border dark:border-white/10 border-black/10 dark:bg-white/5 bg-white/70 text-white backdrop-blur-xl transition hover:text-blue-400"
            >
              <FaLinkedin size={22} />
            </motion.a>

            <motion.a
              whileHover={{ y: -5 }}
              href="#"
              className="flex h-14 w-14 items-center justify-center rounded-2xl border dark:border-white/10 border-black/10 dark:bg-white/5 bg-white/70 text-white backdrop-blur-xl transition hover:text-sky-400"
            >
              <FaFacebook size={22} />
            </motion.a>

          </div>

          {/* COPYRIGHT */}
          <p className="text-sm text-gray-500">
            © 2026 Bonny Alex. All rights reserved.
          </p>

        </div>

      </div>

    </footer>
  )
}