"use client"

import { motion } from "framer-motion"
import Tilt from "react-parallax-tilt"

const projects = [
  {
    title: "Sistem Inventory",
    description:
      "Aplikasi inventory barang berbasis Laravel dengan fitur manajemen stok dan laporan.",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978",
  },

  {
    title: "Sistem Arsip Online",
    description:
      "Sistem pengarsipan digital untuk manajemen dokumen secara online.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
  },

  {
    title: "CMS Pemerintah",
    description:
      "Website CMS modern untuk instansi pemerintahan dengan dashboard admin.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f",
  },

  {
    title: "Website Gereja",
    description:
      "Website modern untuk gereja dengan fitur berita dan galeri.",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
  },
]

export default function Projects() {
  return (
    <section id="projects" className="relative bg-[#050816] px-8 py-32">

      <div className="mx-auto max-w-7xl">

        {/* TITLE */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-20 text-center"
        >

          <p className="text-violet-400">
            My Recent Work
          </p>

          <h2 className="mt-4 text-5xl font-bold text-white">
            Featured Projects
          </h2>

        </motion.div>

        {/* PROJECT GRID */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">

          {projects.map((project, index) => (

            <Tilt
              key={index}
              tiltMaxAngleX={10}
              tiltMaxAngleY={10}
              perspective={1000}
              transitionSpeed={1500}
              scale={1.03}
              gyroscope={true}
            >

              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ y: -10 }}
                className="group overflow-hidden rounded-3xl border dark:border-white/10 border-black/10 dark:bg-white/5 bg-white/70 backdrop-blur-xl"
              >

                {/* IMAGE */}
                <div className="overflow-hidden">

                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-56 w-full object-cover transition duration-500 group-hover:scale-110"
                  />

                </div>

                {/* CONTENT */}
                <div className="p-6">

                  <h3 className="text-2xl font-bold text-white">
                    {project.title}
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed dark:text-gray-400 text-gray-600">
                    {project.description}
                  </p>

                  {/* BUTTON */}
                  <div className="mt-6 flex gap-3">

                    <button className="rounded-xl bg-violet-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-violet-500">
                      Live Demo
                    </button>

                    <button className="rounded-xl border dark:border-white/10 border-black/10 dark:bg-white/5 bg-white/70 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
                      GitHub
                    </button>

                  </div>

                </div>

              </motion.div>

            </Tilt>

          ))}

        </div>

      </div>
    </section>
  )
}