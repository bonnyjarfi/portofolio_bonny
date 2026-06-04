"use client"

import { motion } from "framer-motion"

import {
  BriefcaseBusiness,
  Building2,
  Code2,
  ShieldCheck,
  GraduationCap,
} from "lucide-react"

const experiences = [
  {
    year: "2025 - Present",

    title: "Pranata Komputer",

    company: "BKDD Kabupaten Sorong",

    description:
      "Sub Bidang Data, pengelolaan data, sistem informasi ASN, dan dukungan teknologi pemerintahan.",

    icon: ShieldCheck,
  },

  {
    year: "2023 - Present",

    title: "Freelance Web Developer",

    company: "Self Employed",

    description:
      "Membangun website, dashboard, company profile, dan aplikasi web modern.",

    icon: Code2,
  },

  {
    year: "2023 - 2025",

    title: "IT Support & Web Developer",

    company: "SMA Keberbakatan Olahraga Papua Barat",

    description:
      "IT support sekolah dan pengembangan website serta infrastruktur teknologi sekolah.",

    icon: Building2,
  },

  {
    year: "2021 - 2023",

    title: "Chief Technology Officer (CTO)",

    company: "Bajalan",

    description:
      "Memimpin pengembangan teknologi startup dan inovasi produk digital.",

    icon: BriefcaseBusiness,
  },

  {
    year: "2019 - 2023",

    title: "S1 Informatika",

    company: "Universitas Sebelas Maret (UNS) Surakarta",

    description:
      "Menyelesaikan pendidikan Sarjana Informatika dengan fokus pada Software Engineering, Web Development, Database Systems, Computer Networks, dan Information Technology. Lulus pada tahun 2023.",

    icon: GraduationCap,
  },
]

export default function ExperiencePremium() {
  return (
    <section
      id="experience"
      className="relative px-8 pb-28"
    >

      {/* TITLE */}
      <div className="mx-auto mb-20 max-w-7xl">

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

            Career Journey

          </p>

          <h2 className="text-5xl font-extrabold text-white">

            Experience

          </h2>

        </motion.div>

      </div>

      {/* TIMELINE */}
      <div className="relative mx-auto max-w-5xl">

        {/* LINE */}
        <div className="absolute left-5 top-0 h-full w-[2px] bg-gradient-to-b from-violet-500 to-transparent" />

        <div className="space-y-12">

          {experiences.map((item, index) => {

            const Icon = item.icon

            return (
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
                  delay: index * 0.2,
                }}
                viewport={{
                  once: true,
                }}
                className="relative flex gap-8"
              >

                {/* ICON */}
                <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-r from-violet-600 to-blue-600 shadow-[0_0_30px_rgba(139,92,246,0.6)]">

                  <Icon className="h-6 w-6 text-white" />

                </div>

                {/* CARD */}
                <div
                  className="
                    w-full
                    rounded-3xl
                    border
                    dark:border-white/10 border-black/10
                    dark:bg-white/5 bg-white/70
                    p-8
                    backdrop-blur-xl
                    transition
                    hover:border-violet-500/40
                  "
                >

                  {/* YEAR */}
                  <div className="mb-4 inline-block rounded-full bg-violet-500/10 px-4 py-1 text-sm font-semibold text-violet-400">

                    {item.year}

                  </div>

                  {/* TITLE */}
                  <h3 className="text-3xl font-bold text-white">

                    {item.title}

                  </h3>

                  {/* COMPANY */}
                  <p className="mt-2 text-lg font-semibold text-violet-300">

                    {item.company}

                  </p>

                  {/* DESCRIPTION */}
                  <p className="mt-5 leading-relaxed dark:text-gray-400 text-gray-600">

                    {item.description}

                  </p>

                </div>

              </motion.div>
            )
          })}

        </div>

      </div>

    </section>
  )
}