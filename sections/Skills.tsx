"use client"

import { motion } from "framer-motion"

const skills = [
  { name: "Laravel", level: "95%" },
  { name: "PHP", level: "90%" },
  { name: "Next.js", level: "85%" },
  { name: "React", level: "80%" },
  { name: "Tailwind CSS", level: "90%" },
  { name: "MySQL", level: "88%" },
]

export default function Skills() {
  return (
    <section id="skills" className="relative bg-[#050816] px-8 py-32">

      <div className="mx-auto max-w-7xl">

        {/* TITLE */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-20 text-center"
        >
          <p className="text-violet-400">
            My Expertise
          </p>

          <h2 className="mt-4 text-5xl font-bold text-white">
            Skills & Technologies
          </h2>
        </motion.div>

        <div className="grid gap-12 md:grid-cols-2">

          {/* LEFT */}
          <div className="space-y-8">

            {skills.map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.2 }}
              >

                <div className="mb-3 flex justify-between">
                  <h3 className="text-lg font-semibold text-white">
                    {skill.name}
                  </h3>

                  <span className="text-violet-400">
                    {skill.level}
                  </span>
                </div>

                <div className="h-4 overflow-hidden rounded-full bg-white/10">

                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: skill.level }}
                    transition={{ duration: 1 }}
                    className="h-full rounded-full bg-gradient-to-r from-violet-500 to-blue-500"
                  />

                </div>

              </motion.div>
            ))}

          </div>

          {/* RIGHT */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 gap-6"
          >

            {[
              "Laravel",
              "Next.js",
              "React",
              "PHP",
              "Tailwind",
              "MySQL",
              "TypeScript",
              "GitHub"
            ].map((tech, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="rounded-3xl border dark:border-white/10 border-black/10 dark:bg-white/5 bg-white/70 p-8 text-center backdrop-blur-xl transition hover:border-violet-500/30"
              >

                <div className="mb-4 text-4xl">
                  ⚡
                </div>

                <h3 className="text-xl font-semibold text-white">
                  {tech}
                </h3>

              </motion.div>
            ))}

          </motion.div>

        </div>

      </div>
    </section>
  )
}