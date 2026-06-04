"use client"

import { motion } from "framer-motion"

export default function About() {
  return (
    <section id="about" className="relative bg-[#050816] px-8 py-32">

      <div className="mx-auto max-w-7xl">

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <p className="text-violet-400">Introduction</p>

          <h2 className="mt-4 text-5xl font-bold text-white">
            About Me
          </h2>
        </motion.div>

        {/* Content */}
        <div className="grid gap-10 md:grid-cols-2">

          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="rounded-3xl border dark:border-white/10 border-black/10 dark:bg-white/5 bg-white/70 p-10 backdrop-blur-xl"
          >

            <h3 className="text-3xl font-bold text-white">
              Full Stack Developer & IT Enthusiast
            </h3>

            <p className="text-gray-400 leading-relaxed">
            Saya adalah lulusan S1 Informatika Universitas Sebelas Maret (UNS)
            Surakarta tahun 2023. Memiliki pengalaman dalam pengembangan aplikasi
            web, manajemen sistem informasi, serta dukungan teknologi informasi.
            Saat ini bekerja sebagai Pranata Komputer pada BKDD Kabupaten Sorong
            dan aktif sebagai Freelance Web Developer.
          </p>

            <p className="mt-6 leading-relaxed dark:text-gray-400 text-gray-600">
              Saya adalah seorang developer yang fokus pada
              pengembangan website modern, sistem informasi,
              dan solusi digital berbasis Laravel dan Next.js.

              Saya memiliki ketertarikan besar dalam UI/UX,
              teknologi web modern, jaringan komputer,
              serta pengembangan sistem digital untuk
              kebutuhan pemerintahan maupun organisasi.
            </p>

            <p className="mt-6 leading-relaxed dark:text-gray-400 text-gray-600">
              Saya percaya bahwa teknologi bukan hanya tentang
              coding, tetapi tentang menciptakan solusi
              yang cepat, modern, dan berdampak nyata.
            </p>

          </motion.div>

          {/* RIGHT */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="grid gap-6"
          >

            {/* Card */}
            <div className="rounded-3xl border border-violet-500/20 bg-gradient-to-br from-violet-500/10 to-blue-500/10 p-8">

              <h3 className="text-4xl font-bold text-white">
                15+
              </h3>

              <p className="mt-2 dark:text-gray-400 text-gray-600">
                Projects Completed
              </p>

            </div>

            <div className="rounded-3xl border dark:border-white/10 border-black/10 dark:bg-white/5 bg-white/70 p-8 backdrop-blur-xl">

              <h3 className="text-4xl font-bold text-white">
                3+
              </h3>

              <p className="mt-2 dark:text-gray-400 text-gray-600">
                Years Experience
              </p>

            </div>

            <div className="rounded-3xl border dark:border-white/10 border-black/10 dark:bg-white/5 bg-white/70 p-8 backdrop-blur-xl">

              <h3 className="text-4xl font-bold text-white">
                10+
              </h3>

              <p className="mt-2 dark:text-gray-400 text-gray-600">
                Technologies Used
              </p>

            </div>

          </motion.div>

        </div>

      </div>
    </section>
  )
}