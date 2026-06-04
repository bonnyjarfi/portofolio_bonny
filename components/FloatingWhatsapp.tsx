"use client"

import { FaWhatsapp } from "react-icons/fa"

export default function FloatingWhatsapp() {
  return (
    <a
      href="https://wa.me/6281234567890?text=Halo%20Bonny,%20saya%20tertarik%20dengan%20jasa%20website."
      target="_blank"
      rel="noopener noreferrer"
      className="
        fixed
        bottom-6
        left-6
        z-50
        flex
        h-16
        w-16
        items-center
        justify-center
        rounded-full
        bg-green-500
        text-white
        shadow-[0_0_30px_rgba(34,197,94,0.8)]
        transition
        hover:scale-110
      "
    >
      <FaWhatsapp size={32} />
    </a>
  )
}