"use client"

import { motion } from "framer-motion"
import { Mail, Phone, MapPin } from "lucide-react"

export default function Contact() {
  return (
    <section id="contact"className="relative overflow-hidden bg-[#050816] px-8 py-32">

      {/* Background Glow */}
      <div className="absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/20 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* TITLE */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-20 text-center"
        >

          <p className="text-violet-400">
            Contact Me
          </p>

          <h2 className="mt-4 text-5xl font-bold text-white">
            Let’s Work Together
          </h2>

        </motion.div>

        <div className="grid gap-10 md:grid-cols-2">

          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="rounded-3xl border dark:border-white/10 border-black/10 dark:bg-white/5 bg-white/70 p-10 backdrop-blur-xl"
          >

            <h3 className="text-3xl font-bold text-white">
              Get In Touch
            </h3>

            <p className="mt-6 leading-relaxed dark:text-gray-400 text-gray-600">
              Saya terbuka untuk kolaborasi, freelance,
              maupun project pengembangan website dan sistem informasi modern.
            </p>

            {/* INFO */}
            <div className="mt-10 space-y-6">

              <div className="flex items-center gap-4">

                <div className="rounded-2xl bg-violet-600/20 p-4">
                  <Mail className="text-violet-400" />
                </div>

                <div>
                  <p className="dark:text-gray-400 text-gray-600">
                    Email
                  </p>

                  <h4 className="text-white">
                    jarfibonny@gmail.com
                  </h4>
                </div>

              </div>

              <div className="flex items-center gap-4">

                <div className="rounded-2xl bg-violet-600/20 p-4">
                  <Phone className="text-violet-400" />
                </div>

                <div>
                  <p className="dark:text-gray-400 text-gray-600">
                    Phone
                  </p>

                  <h4 className="text-white">
                    +62 81395045737
                  </h4>
                </div>

              </div>

              <div className="flex items-center gap-4">

                <div className="rounded-2xl bg-violet-600/20 p-4">
                  <MapPin className="text-violet-400" />
                </div>

                <div>
                  <p className="dark:text-gray-400 text-gray-600">
                    Location
                  </p>

                  <h4 className="text-white">
                    Papua Barat Daya, Sorong
                  </h4>
                </div>

              </div>

            </div>

          </motion.div>

          {/* RIGHT */}
          <motion.form
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="rounded-3xl border dark:border-white/10 border-black/10 dark:bg-white/5 bg-white/70 p-10 backdrop-blur-xl"
          >

            <div className="space-y-6">

              <div>
                <label className="mb-2 block text-white">
                  Name
                </label>

                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full rounded-2xl border dark:border-white/10 border-black/10 bg-black/20 px-6 py-4 text-white outline-none transition focus:border-violet-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-white">
                  Email
                </label>

                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full rounded-2xl border dark:border-white/10 border-black/10 bg-black/20 px-6 py-4 text-white outline-none transition focus:border-violet-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-white">
                  Message
                </label>

                <textarea
                  rows={5}
                  placeholder="Write your message..."
                  className="w-full rounded-2xl border dark:border-white/10 border-black/10 bg-black/20 px-6 py-4 text-white outline-none transition focus:border-violet-500"
                />
              </div>

              <button
                className="w-full rounded-2xl bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-4 font-semibold text-white transition hover:scale-[1.02]"
              >
                Send Message
              </button>

            </div>

          </motion.form>

        </div>

      </div>
    </section>
  )
}