"use client"

import { motion } from "framer-motion"

interface TextRevealProps {
  text: string
}

export default function TextReveal({
  text,
}: TextRevealProps) {

  const words = text.split(" ")

  return (
    <div className="flex flex-wrap overflow-hidden">

      {words.map((word, index) => (

        <motion.span
          key={index}
          initial={{
            opacity: 0,
            y: 100,
            rotate: 10,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
            rotate: 0,
          }}
          transition={{
            duration: 0.8,
            delay: index * 0.08,
          }}
          viewport={{ once: true }}
          className="mr-4 inline-block"
        >
          {word}
        </motion.span>

      ))}

    </div>
  )
}