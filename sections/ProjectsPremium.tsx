"use client"

import Image from "next/image"

import { motion } from "framer-motion"

import { ExternalLink } from "lucide-react"

import { FaGithub } from "react-icons/fa"

const projects = [
  {
    title: "Sistem Inventory",
    image: "/project1.jpg",
    category: "Laravel",

    description:
      "Aplikasi inventory barang berbasis Laravel modern untuk pengelolaan stok barang.",

    github: "#",
    demo: "#",
  },

  {
    title: "Sistem Arsip Online",
    image: "/project2.jpg",
    category: "Laravel",

    description:
      "Sistem pengarsipan digital modern untuk instansi pemerintahan.",

    github: "#",
    demo: "#",
  },

  {
    title: "CMS Pemerintah",
    image: "/project3.jpg",
    category: "Next.js",

    description:
      "Website CMS modern untuk publikasi berita dan konten instansi.",

    github: "#",
    demo: "#",
  },
]

export default function ProjectsPremium() {
  return (
    <section
      id="projects"
      className="relative px-8 pb-24"
    >

      {/* BACKGROUND GLOW */}
      <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/10 blur-[120px]" />

      {/* TITLE */}
      <div className="relative z-10 mx-auto mb-16 max-w-7xl">

        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
        >

          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-violet-400">

            Featured Works

          </p>

          <h2 className="text-5xl font-extrabold text-white">

            Featured Projects

          </h2>

        </motion.div>

      </div>

      {/* PROJECT GRID */}
      <div className="relative z-10 mx-auto grid max-w-7xl gap-8 md:grid-cols-2 xl:grid-cols-3">

        {projects.map((project, index) => (

          <motion.div
            key={index}
            initial={{
              opacity: 0,
              y: 40,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: index * 0.2,
            }}
            viewport={{
              once: true,
            }}
            className="
              group
              overflow-hidden
              rounded-3xl
              border
              dark:border-white/10 border-black/10
              dark:bg-white/5 bg-white/70
              backdrop-blur-xl
              transition
              duration-500
              hover:-translate-y-3
              hover:border-violet-500/40
            "
          >

            {/* IMAGE */}
            <div className="relative overflow-hidden">

              <Image
                src={project.image}
                alt={project.title}
                width={700}
                height={400}
                className="
                  h-[240px]
                  w-full
                  object-cover
                  transition
                  duration-700
                  group-hover:scale-110
                "
              />

              {/* OVERLAY */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-transparent to-transparent opacity-90" />

              {/* CATEGORY */}
              <div className="absolute left-5 top-5 rounded-full bg-gradient-to-r from-violet-600 to-blue-600 px-4 py-1 text-sm font-semibold text-white shadow-[0_0_20px_rgba(139,92,246,0.8)]">

                {project.category}

              </div>

            </div>

            {/* CONTENT */}
            <div className="p-7">

              <h3 className="text-2xl font-bold text-white">

                {project.title}

              </h3>

              <p className="mt-4 leading-relaxed dark:text-gray-400 text-gray-600">

                {project.description}

              </p>

              {/* BUTTONS */}
              <div className="mt-8 flex items-center gap-4">

                {/* LIVE DEMO */}
                <a
                  href={project.demo}
                  className="
                    flex
                    items-center
                    gap-2
                    rounded-xl
                    bg-gradient-to-r
                    from-violet-600
                    to-blue-600
                    px-5
                    py-3
                    font-semibold
                    text-white
                    shadow-[0_0_25px_rgba(139,92,246,0.5)]
                    transition
                    hover:scale-105
                  "
                >

                  <ExternalLink size={18} />

                  Live Demo

                </a>

                {/* GITHUB */}
                <a
                  href={project.github}
                  className="
                    flex
                    h-12
                    w-12
                    items-center
                    justify-center
                    rounded-xl
                    border
                    dark:border-white/10 border-black/10
                    dark:bg-white/5 bg-white/70
                    text-white
                    transition
                    hover:border-violet-500
                    hover:text-violet-400
                  "
                >

                  <FaGithub size={20} />

                </a>

              </div>

            </div>

          </motion.div>

        ))}

      </div>

    </section>
  )
}