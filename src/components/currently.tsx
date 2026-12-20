"use client"

import { motion } from "framer-motion"
import { GraduationCap, BookOpen, Microscope, ShieldCheck, Sparkles } from "lucide-react"

const programmes = [
    {
        icon: Microscope,
        title: "NUS Science Research Programme",
        meta: "Dept. of Computer Science · 2026 to present",
        detail: "Selected for faculty-guided enrichment research on generative AI models.",
    },
    {
        icon: ShieldCheck,
        title: "DIS Sentinel Programme",
        meta: "Digital & Intelligence Service · 2026 to present",
        detail: "Member cohort in cyber defence, CTF operations, and applied security fundamentals.",
    },
    {
        icon: Sparkles,
        title: "Applied Research Focus",
        meta: "Ongoing",
        detail: "Cryptographic engine design, LLM routing pipelines, and web application security testing.",
    },
]

export function Currently() {
    return (
        <section id="academic" className="py-16 sm:py-24 border-t border-[#1C2230] scroll-mt-20">
            <div className="container px-4 mx-auto max-w-5xl">
                {/* Section Header */}
                <div className="mb-10 sm:mb-12">
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#EDEDEB] mb-2">
                        Academic Foundation &amp; Research
                    </h2>
                    <p className="text-sm sm:text-base text-[#949BAC] max-w-2xl">
                        A-Level STEM subjects paired with university-level computing research and a national cyber defence programme.
                    </p>
                </div>

                <div className="grid lg:grid-cols-12 gap-6 items-stretch">
                    {/* Left: Current Curriculum */}
                    <motion.div
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.4 }}
                        className="lg:col-span-5 bg-[#0E121A] border border-[#1C2230] p-6 sm:p-8 rounded-2xl flex flex-col"
                    >
                        <div className="flex items-center justify-between mb-5">
                            <span className="text-xs font-medium text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full">
                                Current
                            </span>
                            <GraduationCap className="w-5 h-5 text-[#949BAC]" />
                        </div>

                        <h3 className="text-xl font-bold text-[#EDEDEB] mb-1">
                            Anderson Serangoon Junior College
                        </h3>
                        <p className="text-xs text-[#949BAC] mb-6 tabular-nums">
                            GCE A-Level Candidate · 2026 to 2027
                        </p>

                        <div className="mt-auto">
                            <div className="text-xs font-semibold uppercase tracking-wider text-[#949BAC] mb-2.5 flex items-center gap-1.5">
                                <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
                                <span>PCME Combination</span>
                            </div>
                            <div className="flex flex-wrap gap-2 text-xs">
                                {["H2 Mathematics", "H2 Physics", "H2 Chemistry", "H2 Economics"].map((subject) => (
                                    <span
                                        key={subject}
                                        className="px-2.5 py-1 rounded-md bg-[#141824] border border-[#1C2230] text-[#EDEDEB]"
                                    >
                                        {subject}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* Right: Research & Programmes */}
                    <motion.div
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.4, delay: 0.1 }}
                        className="lg:col-span-7 bg-[#0E121A] border border-[#1C2230] p-6 sm:p-8 rounded-2xl"
                    >
                        <div className="text-xs font-semibold uppercase tracking-wider text-[#949BAC] mb-5">
                            Programmes &amp; Research
                        </div>

                        <div className="divide-y divide-[#1C2230]">
                            {programmes.map((item) => {
                                const Icon = item.icon
                                return (
                                    <div key={item.title} className="flex items-start gap-3.5 py-4 first:pt-0 last:pb-0">
                                        <div className="p-2 rounded-lg bg-[#141824] border border-[#1C2230] text-emerald-400 shrink-0">
                                            <Icon className="w-4 h-4" />
                                        </div>
                                        <div className="min-w-0">
                                            <div className="text-sm font-semibold text-[#EDEDEB] leading-snug">
                                                {item.title}
                                            </div>
                                            <div className="text-[11px] text-[#6B7280] mt-0.5 tabular-nums">
                                                {item.meta}
                                            </div>
                                            <p className="text-xs text-[#949BAC] leading-relaxed mt-1.5">
                                                {item.detail}
                                            </p>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
