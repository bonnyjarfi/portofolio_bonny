import Navbar from "../components/Navbar"

import Hero from "../sections/Hero"

import Stats from "../sections/Stats"

import About from "../sections/About"

import Skills from "../sections/Skills"

import ProjectsPremium from "../sections/ProjectsPremium"

import ExperiencePremium from "../sections/ExperiencePremium"

import Certificates from "../sections/Certificates"

import Testimonials from "../sections/Testimonials"

import CTA from "../sections/CTA"

import Contact from "../sections/Contact"

import Footer from "../sections/Footer"

import FloatingWhatsapp from "../components/FloatingWhatsapp"

export default function Home() {

  return (

    <main className="min-h-screen bg-[#050816] text-white overflow-x-hidden">

      <Navbar />

      <Hero />

      <Stats />

      <About />

      <Skills />

      <ProjectsPremium />

      <ExperiencePremium />

      <Certificates />

      <Testimonials />

      <CTA />

      <Contact />

      <Footer />

      <FloatingWhatsapp />

    </main>

  )
}