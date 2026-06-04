"use client"

import Image from "next/image"

import { motion } from "framer-motion"

import { FaWhatsapp } from "react-icons/fa"

import {
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaYoutube
} from "react-icons/fa"

import {
  SiLaravel,
  SiNextdotjs,
  SiTailwindcss,
  SiMysql,
  SiJavascript
} from "react-icons/si"

import { TypeAnimation } from "react-type-animation"

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden px-8 pb-24 pt-40"
    >

      {/* BACKGROUND */}
      <div className="absolute inset-0 bg-[#050816]" />

      {/* BIG GLOW */}
      <div className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/20 blur-[160px]" />

      {/* SMALL FLOATING DOT */}
      <div className="absolute left-[15%] top-[20%] h-6 w-6 rounded-full bg-violet-500 shadow-[0_0_40px_rgba(139,92,246,1)]" />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-20 lg:grid-cols-2">

        {/* LEFT CONTENT */}
        <div>

          {/* BADGE */}
          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.6,
            }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/10 px-5 py-2 text-sm text-green-400"
          >

            <div className="h-2 w-2 rounded-full bg-green-400" />

            Available for work

          </motion.div>

          {/* TITLE */}
          <motion.h1
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
            }}
            className="text-5xl font-extrabold leading-tight text-white md:text-7xl"
          >

            Hi, I’m

            <br />

            <span className="bg-gradient-to-r from-violet-500 via-fuchsia-500 to-blue-500 bg-clip-text text-transparent">
              Bonny Alex
            </span>

          </motion.h1>

          {/* TYPEWRITER */}
          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              delay: 0.4,
            }}
            className="mt-6 text-2xl font-semibold text-gray-300"
          >

            <TypeAnimation
              sequence={[
                "Full Stack Developer",
                2000,

                "Laravel Developer",
                2000,

                "Next.js Engineer",
                2000,

                "UI/UX Enthusiast",
                2000,

                "Creative Programmer",
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />

          </motion.div>

          {/* DESCRIPTION */}
          <motion.p
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.6,
            }}
            className="mt-8 max-w-xl text-lg leading-relaxed dark:text-gray-400 text-gray-600"
          >

            Saya membangun aplikasi web modern,
            cepat, dan berdampak menggunakan
            teknologi terbaru seperti Laravel,
            Next.js, dan Tailwind CSS.

          </motion.p>

          {/* BUTTONS */}
          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.8,
            }}
            className="mt-10 flex flex-wrap gap-5"
          >

            <button className="rounded-2xl bg-gradient-to-r from-violet-600 to-blue-600 px-8 py-4 font-semibold text-white shadow-[0_0_40px_rgba(139,92,246,0.7)] transition hover:scale-105">

              Lihat Project Saya

            </button>

            <button className="rounded-2xl border dark:border-white/10 border-black/10 dark:bg-white/5 bg-white/70 px-8 py-4 font-semibold text-white backdrop-blur-xl transition hover:border-violet-500/40">

              Hubungi Saya

            </button>

          </motion.div>

          {/* SOCIAL ICONS */}
          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              delay: 1,
            }}
            className="mt-10 flex gap-4"
          >

            {[
              FaGithub,
              FaLinkedin,
              FaInstagram,
              FaYoutube,
            ].map((Icon, index) => (

              <a
                key={index}
                href="#"
                className="flex h-14 w-14 items-center justify-center rounded-2xl border dark:border-white/10 border-black/10 dark:bg-white/5 bg-white/70 text-white backdrop-blur-xl transition hover:-translate-y-1 hover:border-violet-500"
              >

                <Icon size={22} />

              </a>

            ))}

          </motion.div>

        </div>

        {/* RIGHT CONTENT */}
        <div className="relative flex items-center justify-center">

          {/* OUTER RING */}
          <div
            className="
              absolute
              h-[430px]
              w-[430px]
              rounded-full
              border
              border-violet-500/40
              shadow-[0_0_100px_rgba(139,92,246,0.9)]
            "
          />

          {/* INNER GLOW */}
          <div className="absolute h-[320px] w-[320px] rounded-full bg-violet-600/20 blur-[100px]" />

          {/* FLOATING ICONS */}

          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
           className="absolute -left-10 top-16 rounded-3xl border dark:border-white/10 border-black/10 dark:bg-white/5 bg-white/70 p-5 backdrop-blur-xl"
          >
            <SiLaravel className="text-5xl text-red-500" />
          </motion.div>

          <motion.div
            animate={{ y: [0, 20, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
            }}
           className="absolute -right-10 top-10 rounded-3xl border dark:border-white/10 border-black/10 dark:bg-white/5 bg-white/70 p-5 backdrop-blur-xl"
          >
            <SiNextdotjs className="text-5xl text-white" />
          </motion.div>

          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{
              duration: 6,
              repeat: Infinity,
            }}
            className="absolute bottom-17 -left-6 rounded-2xl border dark:border-white/10 border-black/10 dark:bg-white/5 bg-white/70 p-5 backdrop-blur-xl"
          >
            <SiTailwindcss className="text-5xl text-sky-400" />
          </motion.div>

          <motion.div
            animate={{ y: [0, 15, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
            }}
            className="absolute bottom-10 right-10 rounded-3xl border dark:border-white/10 border-black/10 dark:bg-white/5 bg-white/70 p-5 backdrop-blur-xl"
          >
            <SiMysql className="text-5xl text-orange-400" />
          </motion.div>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
            className="absolute right-10 top-1/3 rounded-3xl border dark:border-white/10 border-black/10 dark:bg-white/5 bg-white/70 p-5 backdrop-blur-xl"
          >
            <SiJavascript className="text-5xl text-yellow-400" />
          </motion.div>

         {/* PHOTO */}
<motion.div
  initial={{
    opacity: 0,
    scale: 0.8,
  }}
  animate={{
    opacity: 1,
    scale: 1,
  }}
  transition={{
    duration: 1,
  }}
  className="relative z-10 flex items-center justify-center"
>

  {/* PHOTO CONTAINER */}
  <div
    className="
      relative
      flex
      h-[430px]
      w-[430px]
      items-center
      justify-center
      overflow-visible
      rounded-full
    "
  >

    {/* EXTRA GLOW */}
    <div className="absolute inset-0 rounded-full bg-violet-500/20 blur-[90px]" />

    <Image
      src="/profile1.png"
      alt="Bonny Alex"
      width={330}
      height={520}
      priority
      className="
  relative
  z-10
  h-auto
  w-auto
  object-contain
  drop-shadow-[0_0_40px_rgba(139,92,246,0.7)]
"
    />

  </div>

</motion.div>
        </div>

      </div>

    </section>
  )
}