"use client"

import { motion } from "framer-motion"

const experiences = [
  {
    year: "2025 - Present",
    title: "Pranata Komputer",
    company: "BKDD Kabupaten Sorong",
    description:
      "Bertugas pada Sub Bidang Data dengan fokus pada pengelolaan data, sistem informasi ASN, dukungan teknologi, serta pengembangan solusi digital untuk meningkatkan efisiensi pelayanan pemerintahan.",
  },

  {
    year: "2023 - Present",
    title: "Freelance Web Developer",
    company: "Self Employed",
    description:
      "Membangun berbagai website modern, dashboard, company profile, sistem informasi, dan aplikasi berbasis web menggunakan Laravel, Next.js, dan teknologi web modern lainnya.",
  },

  {
    year: "2023 - 2025",
    title: "IT Support & Web Developer",
    company: "SMA Keberbakatan Olahraga Provinsi Papua Barat",
    description:
      "Menjadi IT Support sekolah sekaligus mengembangkan website sekolah dan membantu pengelolaan infrastruktur teknologi untuk mendukung kegiatan administrasi dan pendidikan.",
  },

  {
    year: "2021 - 2023",
    title: "Chief Technology Officer (CTO)",
    company: "Bajalan",
    description:
      "Memimpin pengembangan teknologi dan strategi digital startup Bajalan, termasuk pengembangan sistem, manajemen tim teknologi, dan inovasi produk digital.",
  },
]

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-[#050816] px-8 py-32"
    >

      {/* GLOW */}
      <div className="absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-6xl">

        {/* TITLE */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-20 text-center"
        >

          <p className="text-violet-400">
            Career Journey
          </p>

          <h2 className="mt-4 text-5xl font-bold text-white">
            Experience
          </h2>

        </motion.div>

        {/* TIMELINE */}
        <div className="relative border-l dark:border-white/10 border-black/10 pl-10">

          {experiences.map((exp, index) => (

            <motion.div
              key={index}
              initial={{
                opacity: 0,
                x: -40,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                duration: 0.7,
                delay: index * 0.2,
              }}
              className="relative mb-16"
            >

              {/* DOT */}
              <div className="absolute -left-[49px] top-2 h-6 w-6 rounded-full border-4 border-[#050816] bg-gradient-to-r from-violet-500 to-blue-500 shadow-[0_0_20px_rgba(139,92,246,0.8)]" />

              {/* CARD */}
              <div className="rounded-3xl border dark:border-white/10 border-black/10 dark:bg-white/5 bg-white/70 p-8 backdrop-blur-xl">

                <p className="text-sm text-violet-400">
                  {exp.year}
                </p>

                <h3 className="mt-3 text-2xl font-bold text-white">
                  {exp.title}
                </h3>

                <p className="mt-2 text-lg text-blue-400">
                  {exp.company}
                </p>

                <p className="mt-4 leading-relaxed dark:text-gray-400 text-gray-600">
                  {exp.description}
                </p>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  )
}