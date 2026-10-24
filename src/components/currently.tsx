"use client"

import { motion } from "framer-motion"
import { GraduationCap, Award, BookOpen, Sparkles } from "lucide-react"

const oLevelSubjects = [
    { subject: "Elementary Mathematics", grade: "A1", distinction: true },
    { subject: "Combined Humanities (SS/Geog)", grade: "A1", distinction: true },
    { subject: "Additional Mathematics", grade: "A2", distinction: true },
    { subject: "Pure Physics", grade: "A2", distinction: true },
    { subject: "Pure Chemistry", grade: "A2", distinction: true },
    { subject: "English Language", grade: "A2", distinction: true },
    { subject: "Pure Biology", grade: "B3", distinction: false },
    { subject: "Hindi", grade: "B3", distinction: false },
]

export function Currently() {
    return (
        <section id="academic" className="py-16 sm:py-24 border-t border-[#1C2230] scroll-mt-20">
            <div className="container px-4 mx-auto max-w-5xl">
                {/* Section Header */}
                <div className="mb-10 sm:mb-14">
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#EDEDEB] mb-2">
                        Academic Dossier & Current Focus
                    </h2>
                    <p className="text-sm sm:text-base text-[#949BAC] max-w-2xl">
                        Rigorous STEM coursework at Anderson Serangoon Junior College alongside certified GCE O-Level credentials and active engineering builds.
                    </p>
                </div>

                {/* 2-Column Dossier Grid */}
                <div className="grid lg:grid-cols-12 gap-6 sm:gap-8 items-start mb-10">
                    {/* Left Column: JC1 ASRJC & Focus (5 cols) */}
                    <motion.div
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.4 }}
                        className="lg:col-span-5 bg-[#0E121A] border border-[#1C2230] p-6 sm:p-8 rounded-2xl flex flex-col justify-between"
                    >
                        <div>
                            <div className="flex items-center justify-between mb-4">
                                <span className="text-xs font-medium text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full">
                                    Current JC1 · Singapore
                                </span>
                                <GraduationCap className="w-5 h-5 text-[#949BAC]" />
                            </div>

                            <h3 className="text-xl font-bold text-[#EDEDEB] mb-1">
                                Anderson Serangoon Junior College
                            </h3>
                            <p className="text-xs text-[#949BAC] mb-6">
                                GCE A-Level Candidate (2026 – 2027)
                            </p>

                            <div className="space-y-4">
                                <div>
                                    <div className="text-xs font-semibold uppercase tracking-wider text-[#949BAC] mb-2 flex items-center gap-1.5">
                                        <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
                                        <span>PCME Academic Curriculum</span>
                                    </div>
                                    <div className="grid grid-cols-2 gap-2 text-xs">
                                        <div className="p-2.5 rounded-lg bg-[#141824] border border-[#1C2230] text-[#EDEDEB]">
                                            <span className="font-semibold text-emerald-400">H2</span> Mathematics
                                        </div>
                                        <div className="p-2.5 rounded-lg bg-[#141824] border border-[#1C2230] text-[#EDEDEB]">
                                            <span className="font-semibold text-emerald-400">H2</span> Physics
                                        </div>
                                        <div className="p-2.5 rounded-lg bg-[#141824] border border-[#1C2230] text-[#EDEDEB]">
                                            <span className="font-semibold text-emerald-400">H2</span> Chemistry
                                        </div>
                                        <div className="p-2.5 rounded-lg bg-[#141824] border border-[#1C2230] text-[#EDEDEB]">
                                            <span className="font-semibold text-emerald-400">H2</span> Economics
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-4 border-t border-[#1C2230]">
                                    <div className="text-xs font-semibold uppercase tracking-wider text-[#949BAC] mb-2 flex items-center gap-1.5">
                                        <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                                        <span>Active Technical Research</span>
                                    </div>
                                    <p className="text-xs text-[#949BAC] leading-relaxed">
                                        Architecting agentic reasoning workflows with Google Gemini API, analyzing web application threat vectors, and engineering 3D WebGL computational engines.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Column: Verified GCE O-Level Scores (7 cols) */}
                    <motion.div
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.4, delay: 0.1 }}
                        className="lg:col-span-7 bg-[#0E121A] border border-[#1C2230] p-6 sm:p-8 rounded-2xl"
                    >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-[#1C2230]">
                            <div>
                                <h3 className="text-lg font-bold text-[#EDEDEB]">
                                    St. Hilda&apos;s Secondary School
                                </h3>
                                <p className="text-xs text-[#949BAC]">
                                    Official GCE O-Level National Examination Results (2025)
                                </p>
                            </div>

                            <div className="flex items-center gap-2">
                                <div className="px-3 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-xs font-semibold text-emerald-400 flex items-center gap-1.5">
                                    <Award className="w-3.5 h-3.5" />
                                    <span>Raw L1R5: 10</span>
                                </div>
                                <div className="px-3 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-xs font-semibold text-emerald-400">
                                    <span>Nett L1R5: 8</span>
                                </div>
                            </div>
                        </div>

                        {/* Subject Table */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {oLevelSubjects.map((item, idx) => (
                                <div
                                    key={idx}
                                    className="p-3 rounded-xl bg-[#141824] border border-[#1C2230] flex items-center justify-between transition-colors hover:border-white/10"
                                >
                                    <span className="text-xs text-[#949BAC]">
                                        {item.subject}
                                    </span>
                                    <span
                                        className={`text-xs font-bold px-2 py-0.5 rounded tabular-nums ${
                                            item.distinction
                                                ? "text-emerald-400 bg-emerald-500/10 border border-emerald-500/20"
                                                : "text-[#EDEDEB] bg-white/5 border border-white/10"
                                        }`}
                                    >
                                        {item.grade}
                                    </span>
                                </div>
                            ))}
                        </div>

                        <div className="mt-4 pt-3 border-t border-[#1C2230] flex items-center justify-between text-xs text-[#949BAC]">
                            <span>6 Distinctions across Pure Sciences & Humanities</span>
                            <span className="font-medium text-emerald-400">Top Scholastic Tier</span>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
