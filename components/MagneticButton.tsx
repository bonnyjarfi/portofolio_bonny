"use client"

import {
  motion,
  useMotionValue,
  useSpring
} from "framer-motion"

import { ReactNode } from "react"

interface MagneticButtonProps {
  children: ReactNode
}

export default function MagneticButton({
  children,
}: MagneticButtonProps) {

  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const springX = useSpring(x, {
    stiffness: 150,
    damping: 15,
  })

  const springY = useSpring(y, {
    stiffness: 150,
    damping: 15,
  })

  const handleMouseMove = (
    e: React.MouseEvent<HTMLButtonElement>
  ) => {

    const rect = e.currentTarget.getBoundingClientRect()

    const width = rect.width
    const height = rect.height

    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top

    const xPct = mouseX / width - 0.5
    const yPct = mouseY / height - 0.5

    x.set(xPct * 20)
    y.set(yPct * 20)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.button
      style={{
        x: springX,
        y: springY,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={{ scale: 0.95 }}
      className="rounded-2xl bg-gradient-to-r from-violet-600 to-blue-600 px-8 py-4 font-semibold text-white shadow-[0_0_40px_rgba(139,92,246,0.5)] transition"
    >
      {children}
    </motion.button>
  )
}