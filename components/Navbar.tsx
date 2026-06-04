"use client"

import Link from "next/link"
import { useState } from "react"

import {
  Menu,
  X
} from "lucide-react"

import {
  motion,
  AnimatePresence
} from "framer-motion"

export default function Navbar() {

  const [open, setOpen] = useState(false)

  return (
    <nav className="fixed top-0 z-50 w-full border-b dark:border-white/10 border-black/10 bg-black/20 backdrop-blur-xl">

      <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-5">

        {/* LOGO */}
        <h1 className="text-3xl font-extrabold text-white">

          Bonny
          <span className="bg-gradient-to-r from-violet-500 to-blue-500 bg-clip-text text-transparent">
            Alex
          </span>

        </h1>

        {/* DESKTOP MENU */}
        <div className="hidden items-center gap-8 md:flex">

          <Link
            href="#home"
            className="text-sm font-medium text-white transition hover:text-violet-400"
          >
            Home
          </Link>

          <Link
           href="#about"
            className="text-sm font-medium text-white transition hover:text-violet-400"
          >
            About
          </Link>

          <Link
            href="#skills"
            className="text-sm font-medium text-white transition hover:text-violet-400"
          >
            Skills
          </Link>

          <Link
            href="#projects"
            className="text-sm font-medium text-white transition hover:text-violet-400"
          >
            Projects
          </Link>

          <Link
            href="#experience"
            className="text-sm font-medium text-white transition hover:text-violet-400"
          >
            Experience
          </Link>

          <Link
           href="#contact"
            className="text-sm font-medium text-white transition hover:text-violet-400"
          >
            Contact
          </Link>

        </div>

        {/* MOBILE BUTTON */}
        <button
          onClick={() => setOpen(!open)}
          className="flex items-center justify-center rounded-xl border dark:border-white/10 border-black/10 dark:bg-white/5 bg-white/70 p-3 text-white backdrop-blur-xl md:hidden"
        >

          {open ? <X /> : <Menu />}

        </button>

      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>

        {open && (

          <motion.div
            initial={{
              opacity: 0,
              y: -20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: -20,
            }}
            className="border-t dark:border-white/10 border-black/10 bg-[#050816]/95 backdrop-blur-2xl md:hidden"
          >

            <div className="flex flex-col gap-6 px-8 py-8">

              <Link
                href="/"
                className="text-lg text-white transition hover:text-violet-400"
              >
                Home
              </Link>

              <Link
                href="/"
                className="text-lg text-white transition hover:text-violet-400"
              >
                About
              </Link>

              <Link
                href="/"
                className="text-lg text-white transition hover:text-violet-400"
              >
                Skills
              </Link>

              <Link
                href="/"
                className="text-lg text-white transition hover:text-violet-400"
              >
                Projects
              </Link>

              <Link
                href="/"
                className="text-lg text-white transition hover:text-violet-400"
              >
                Experience
              </Link>

              <Link
                href="/"
                className="text-lg text-white transition hover:text-violet-400"
              >
                Contact
              </Link>

            </div>

          </motion.div>

        )}

      </AnimatePresence>

    </nav>
  )
}