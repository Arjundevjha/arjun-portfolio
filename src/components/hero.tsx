"use client"

import { motion } from "framer-motion"
import { ArrowDown, ArrowUpRight } from "lucide-react"
import Link from "next/link"

const focusAreas = [
    "Systems Software",
    "Generative AI & Agentic Workflows",
    "Applied Cryptography & Pentesting",
    "Autonomous Robotics",
]

export function Hero() {
    return (
        <section id="about" className="relative min-h-[85vh] min-h-[85dvh] flex flex-col justify-center pt-28 sm:pt-36 pb-16 sm:pb-20 overflow-hidden">
            <div className="container px-4 mx-auto max-w-5xl relative z-10">
                {/* Status Indicator */}
                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35 }}
                    className="flex items-center gap-2 mb-6"
                >
                    <span className="flex h-2 w-2 relative">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    <span className="text-xs text-[#949BAC] tracking-tight">
                        Anderson Serangoon JC (JC1) · Singapore
                    </span>
                </motion.div>

                {/* Main Headline */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.08 }}
                    className="mb-6 sm:mb-8"
                >
                    <h1 className="text-3xl xs:text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#EDEDEB] leading-[1.12] sm:leading-[1.06] max-w-4xl text-balance">
                        Building agentic systems, applied cryptography, and systems software.
                    </h1>
                </motion.div>

                {/* Subtext Narrative */}
                <motion.p
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.16 }}
                    className="text-base sm:text-lg md:text-xl text-[#949BAC] max-w-2xl leading-relaxed mb-8 sm:mb-10"
                >
                    Student engineer exploring autonomous AI pipelines, web penetration testing, and algorithmic computation. Focused on mathematically verified architectures and production software.
                </motion.p>

                {/* Focus Areas Bar */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.24 }}
                    className="flex flex-wrap items-center gap-2 sm:gap-2.5 mb-10 sm:mb-12"
                >
                    {focusAreas.map((area, idx) => (
                        <div
                            key={idx}
                            className="px-3 py-1 rounded-full bg-[#121620] border border-[#1C2230] text-xs text-[#949BAC] hover:text-[#EDEDEB] hover:border-white/20 transition-colors"
                        >
                            {area}
                        </div>
                    ))}
                </motion.div>

                {/* CTAs */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.32 }}
                    className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 max-w-md sm:max-w-none"
                >
                    <Link
                        href="#projects"
                        onClick={(e) => {
                            e.preventDefault()
                            document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
                        }}
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#EDEDEB] text-[#090B0F] font-semibold text-sm hover:bg-white active:bg-white/90 transition-all duration-150 min-h-[46px]"
                    >
                        <span>Explore Flagship Work</span>
                        <ArrowDown className="w-4 h-4" />
                    </Link>

                    <Link
                        href="https://github.com/Arjundevjha"
                        target="_blank"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#0E121A] hover:bg-[#151A24] border border-[#1C2230] hover:border-white/20 text-[#EDEDEB] text-sm font-medium transition-all duration-150 min-h-[46px]"
                    >
                        <span>GitHub Archive</span>
                        <ArrowUpRight className="w-4 h-4 text-[#949BAC]" />
                    </Link>
                </motion.div>
            </div>
        </section>
    )
}
