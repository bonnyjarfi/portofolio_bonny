"use client"

import { motion } from "framer-motion"

import {
  Briefcase,
  Code2,
  Layers3,
  Star,
  GraduationCap,
} from "lucide-react"

const stats = [
  {
    icon: GraduationCap,
    value: "S1",
    label: "Informatics (UNS)",
  },

  {
    icon: GraduationCap,
    value: "2023",
    label: "Graduated",
  },

  {
    icon: Briefcase,
    value: "3+",
    label: "Years Experience",
  },

  {
    icon: Code2,
    value: "15+",
    label: "Projects Completed",
  },

  {
    icon: Layers3,
    value: "10+",
    label: "Technologies",
  },

  {
    icon: Star,
    value: "100%",
    label: "Client Satisfaction",
  },
]

export default function Stats() {
  return (
    <section className="relative px-8 pb-20 -mt-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">

          {stats.map((item, index) => {
            const Icon = item.icon

            return (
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
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                viewport={{
                  once: true,
                }}
                className="
                  group
                  relative
                  overflow-hidden
                  rounded-3xl
                  border
                  border-white/10
                  bg-white/5
                  p-8
                  backdrop-blur-xl
                  transition-all
                  duration-300
                  hover:-translate-y-2
                  hover:border-violet-500/40
                "
              >
                {/* Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-violet-500/0 via-violet-500/0 to-blue-500/0 opacity-0 transition duration-500 group-hover:opacity-100 group-hover:from-violet-500/10 group-hover:to-blue-500/10" />

                {/* Icon */}
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-violet-600 to-blue-600 shadow-[0_0_30px_rgba(139,92,246,0.5)]">
                  <Icon className="h-8 w-8 text-white" />
                </div>

                {/* Value */}
                <h2 className="text-4xl font-extrabold text-white">
                  {item.value}
                </h2>

                {/* Label */}
                <p className="mt-3 text-sm text-gray-400">
                  {item.label}
                </p>
              </motion.div>
            )
          })}

        </div>
      </div>
    </section>
  )
}