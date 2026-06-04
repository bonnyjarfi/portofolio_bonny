"use client"

import Image from "next/image"

import { motion } from "framer-motion"

import {
  ChevronLeft,
  ChevronRight,
  Star
} from "lucide-react"

const testimonials = [
  {
    name: "John Doe",
    role: "Kepala Dinas Kominfo",

    image: "/client1.jpg",

    text:
      "Bonny adalah developer yang sangat profesional, cepat memahami kebutuhan, dan memberikan hasil yang berkualitas tinggi.",
  },

  {
    name: "Michael Smith",
    role: "CEO Startup",

    image: "/client2.jpg",

    text:
      "Website yang dibuat sangat modern dan premium. Sangat puas dengan hasilnya.",
  },

  {
    name: "Andreas",
    role: "Freelance Client",

    image: "/client3.jpg",

    text:
      "Komunikasi bagus, pengerjaan cepat, dan desain sangat menarik.",
  },
]

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative px-8 pb-28"
    >

      {/* BACKGROUND */}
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

            Testimonials

          </p>

          <h2 className="text-5xl font-extrabold text-white">

            What Clients Say

          </h2>

        </motion.div>

      </div>

      {/* GRID */}
      <div className="relative z-10 mx-auto grid max-w-7xl gap-8 md:grid-cols-3">

        {testimonials.map((item, index) => (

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
              rounded-3xl
              border
              dark:border-white/10 border-black/10
              dark:bg-white/5 bg-white/70
              p-8
              backdrop-blur-xl
              transition
              duration-500
              hover:-translate-y-3
              hover:border-violet-500/40
            "
          >

            {/* STARS */}
            <div className="mb-6 flex gap-1">

              {[...Array(5)].map((_, i) => (

                <Star
                  key={i}
                  className="h-5 w-5 fill-yellow-400 text-yellow-400"
                />

              ))}

            </div>

            {/* TEXT */}
            <p className="leading-relaxed text-gray-300">

              "{item.text}"

            </p>

            {/* PROFILE */}
            <div className="mt-8 flex items-center gap-4">

              <Image
                src={item.image}
                alt={item.name}
                width={60}
                height={60}
                className="h-14 w-14 rounded-full object-cover border dark:border-white/10 border-black/10"
              />

              <div>

                <h3 className="font-bold text-white">

                  {item.name}

                </h3>

                <p className="text-sm text-violet-400">

                  {item.role}

                </p>

              </div>

            </div>

          </motion.div>

        ))}

      </div>

    </section>
  )
}