"use client"

import { motion } from "framer-motion"
import { ArrowDown, ArrowUpRight, FileText } from "lucide-react"
import Link from "next/link"
import { ContributionGraph, LiveContributionCount } from "@/components/github-activity"

const focusAreas = [
    "Agentic AI Systems",
    "Applied Cryptography",
    "Backend Engineering",
]

const proofMetrics = [
    { value: "3", label: "live deployed web systems" },
    { value: "2nd", label: "national CTF runner-up (DIS/MINDEF)" },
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
                    className="flex flex-wrap items-center gap-x-2 gap-y-1 mb-6"
                >
                    <span className="flex h-2 w-2 relative">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    <span className="text-xs text-[#949BAC] tracking-tight">
                        ASRJC (JC1)
                    </span>
                    <span className="text-xs text-[#3A4254]" aria-hidden="true">/</span>
                    <span className="text-xs text-emerald-400/90 tracking-tight">
                        Open to AI engineering internships
                    </span>
                </motion.div>

                {/* Name */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.08 }}
                    className="mb-3 sm:mb-4"
                >
                    <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#EDEDEB] leading-[1.08] max-w-4xl text-balance">
                        Arjun Dev Jha
                    </h1>
                </motion.div>

                {/* Role & Location */}
                <motion.p
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.14 }}
                    className="text-lg sm:text-2xl font-medium tracking-tight mb-6 sm:mb-7"
                >
                    <span className="text-emerald-400">AI Engineer</span>
                    <span className="mx-2.5 text-[#3A4254]" aria-hidden="true">/</span>
                    <span className="text-[#949BAC]">Singapore</span>
                </motion.p>

                {/* Subtext Narrative */}
                <motion.p
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.2 }}
                    className="text-base sm:text-lg md:text-xl text-[#949BAC] max-w-2xl leading-relaxed mb-6 sm:mb-7"
                >
                    I build AI systems that ship. Recent work includes a 1,000-question A-Level examination platform, an AI research tool that turns long papers into navigable mindmaps, and a deployed 3D cryptography museum.
                </motion.p>

                {/* Focus Areas Bar */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.24 }}
                    className="flex flex-wrap items-center gap-2 sm:gap-2.5 mb-8 sm:mb-10"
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
                        href="/resume.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#EDEDEB] text-[#090B0F] font-semibold text-sm hover:bg-white active:bg-white/90 transition-all duration-150 min-h-[46px]"
                    >
                        <FileText className="w-4 h-4" />
                        <span>View Resume (PDF)</span>
                        <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
                    </Link>

                    <button
                        type="button"
                        onClick={() => {
                            document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
                        }}
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#121620] hover:bg-[#1A2030] border border-[#1C2230] hover:border-white/20 text-[#EDEDEB] text-sm font-medium transition-all duration-150 min-h-[46px]"
                    >
                        <span>Explore Flagship Work</span>
                        <ArrowDown className="w-4 h-4 text-[#949BAC]" />
                    </button>

                    <Link
                        href="https://github.com/Arjundevjha"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#0E121A] hover:bg-[#151A24] border border-[#1C2230] hover:border-white/20 text-[#EDEDEB] text-sm font-medium transition-all duration-150 min-h-[46px]"
                    >
                        <span>GitHub Archive</span>
                        <ArrowUpRight className="w-4 h-4 text-[#949BAC]" />
                    </Link>
                </motion.div>

                {/* Proof Strip */}
                <motion.dl
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.4 }}
                    className="grid grid-cols-3 gap-3 mt-10 sm:mt-14 border-t border-[#1C2230] pt-6 max-w-3xl"
                >
                    <div className="pr-2 sm:pr-5">
                        <dt className="text-lg sm:text-2xl font-bold text-[#EDEDEB] tracking-tight">
                            <LiveContributionCount />
                        </dt>
                        <dd className="text-[10px] sm:text-xs text-[#949BAC] mt-0.5 leading-snug">
                            GitHub contributions, last 12 months
                        </dd>
                    </div>
                    {proofMetrics.map((metric) => (
                        <div key={metric.label} className="pr-2 sm:pr-5">
                            <dt className="text-lg sm:text-2xl font-bold text-[#EDEDEB] tabular-nums tracking-tight">
                                {metric.value}
                            </dt>
                            <dd className="text-[10px] sm:text-xs text-[#949BAC] mt-0.5 leading-snug">
                                {metric.label}
                            </dd>
                        </div>
                    ))}
                </motion.dl>

                {/* Live GitHub contribution calendar */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.5 }}
                >
                    <ContributionGraph />
                </motion.div>
            </div>
        </section>
    )
}
