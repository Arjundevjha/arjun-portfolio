import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { Currently } from "@/components/currently"
import { Projects } from "@/components/projects"
import { Capabilities } from "@/components/capabilities"
import { Experience } from "@/components/experience"
import { Journey } from "@/components/journey"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-[#090B0F] text-[#EDEDEB] font-sans antialiased">
      <Navbar />
      <Hero />
      <Currently />
      <Capabilities />
      <Projects />
      <Experience />
      <Journey />
      <Footer />
    </main>
  )
}
