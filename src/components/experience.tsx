"use client"

import { motion } from "framer-motion"
import { Building2, Calendar, ShieldCheck, BrainCircuit, CheckCircle, Quote } from "lucide-react"

const experiences = [
    {
        date: "May 2025",
        role: "AI Application Developer",
        organization: "Analytics Resource",
        icon: BrainCircuit,
        headline: "Production GenAI Event Chatbot",
        scope: "Engineered and deployed a full-stack conversational AI agent for high-traffic school symposium event enquiry workflows in partnership with teammate Aarav Rastogi.",
        stack: ["React", "Google Gemini API", "Node.js", "Express", "Production Deployment"],
        outcomes: [
            "Codebase audited and approved by Director Neena Bhalla",
            "Deployed to live production handling concurrent attendee queries",
            "Zero-downtime lifecycle across all symposium sessions",
        ],
        reference: "Reference: Neena Bhalla, Director",
    },
    {
        date: "March 2023",
        role: "Security Pentesting Researcher",
        organization: "Baskit.app",
        icon: ShieldCheck,
        headline: "E-Commerce Web Penetration Assessment",
        scope: "Performed comprehensive black-box and grey-box security penetration testing across web application endpoints, session tokens, and input validation layers.",
        stack: ["Web Pentesting", "Vulnerability Assessment", "Payload Testing", "OWASP Top 10"],
        outcomes: [
            "Discovered and documented critical input boundary vulnerabilities",
            "Authored full technical remediation security audit report",
            "Delivered actionable engineering patch recommendations to founder",
        ],
        reference: "Reference: Yann B. Schuermans, Founder",
    },
]

export function Experience() {
    return (
        <section id="experience" className="py-16 sm:py-24 border-t border-[#1C2230] scroll-mt-20">
            <div className="container px-4 mx-auto max-w-5xl">
                {/* Section Header */}
                <div className="mb-10 sm:mb-14">
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#EDEDEB] mb-2">
                        Industry Experience
                    </h2>
                    <p className="text-sm sm:text-base text-[#949BAC] max-w-2xl">
                        Applied cybersecurity penetration assessments and production conversational AI systems engineered for real-world clients.
                    </p>
                </div>

                {/* Experience Cards Grid */}
                <div className="grid md:grid-cols-2 gap-6 sm:gap-8 mb-10 sm:mb-12">
                    {experiences.map((item, idx) => {
                        const Icon = item.icon
                        return (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 14 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.1 }}
                                transition={{ duration: 0.35, delay: idx * 0.1 }}
                                className="bg-[#0E121A] border border-[#1C2230] hover:border-white/20 rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-colors group"
                            >
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between gap-2">
                                        <div className="flex items-center gap-2">
                                            <div className="p-2 rounded-lg bg-[#141824] border border-[#1C2230] text-emerald-400">
                                                <Icon className="w-5 h-5" />
                                            </div>
                                            <span className="text-sm font-semibold text-[#EDEDEB] flex items-center gap-1.5">
                                                <Building2 className="w-4 h-4 text-[#6B7280]" />
                                                <span>{item.organization}</span>
                                            </span>
                                        </div>

                                        <span className="text-xs text-[#949BAC] bg-[#141824] px-2.5 py-1 rounded-full border border-[#1C2230] flex items-center gap-1">
                                            <Calendar className="w-3.5 h-3.5 text-[#6B7280]" />
                                            <span>{item.date}</span>
                                        </span>
                                    </div>

                                    <div>
                                        <div className="text-xs font-medium text-emerald-400 mb-1">
                                            {item.role}
                                        </div>
                                        <h3 className="text-xl font-bold text-[#EDEDEB] group-hover:text-white transition-colors">
                                            {item.headline}
                                        </h3>
                                    </div>

                                    <p className="text-xs sm:text-sm text-[#949BAC] leading-relaxed">
                                        {item.scope}
                                    </p>

                                    {/* Stack */}
                                    <div className="flex flex-wrap gap-1.5 pt-1">
                                        {item.stack.map((s) => (
                                            <span
                                                key={s}
                                                className="px-2.5 py-0.5 rounded-md bg-[#141824] border border-[#1C2230] text-xs text-[#949BAC]"
                                            >
                                                {s}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Outcomes */}
                                    <div className="space-y-2 pt-2">
                                        <div className="text-xs font-semibold text-[#6B7280] uppercase tracking-wider">
                                            Key Deliverables:
                                        </div>
                                        {item.outcomes.map((outcome, oIdx) => (
                                            <div
                                                key={oIdx}
                                                className="flex items-start gap-2 text-xs text-[#EDEDEB]/90"
                                            >
                                                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                                                <span>{outcome}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="mt-6 pt-4 border-t border-[#1C2230] text-xs text-[#6B7280]">
                                    {item.reference}
                                </div>
                            </motion.div>
                        )
                    })}
                </div>

                {/* Mentor Feedback Pull-Quote */}
                <div className="bg-[#0E121A] border border-[#1C2230] rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center gap-5">
                    <Quote className="w-8 h-8 text-emerald-400/80 shrink-0 mt-1" />
                    <div>
                        <blockquote className="text-sm sm:text-base text-[#EDEDEB] italic leading-relaxed mb-2 font-normal">
                            &quot;Keen to acquire new knowledge, does not hesitate to seek clarification. Possesses great depth of mathematical & technical thinking which he proactively shares with peers.&quot;
                        </blockquote>
                        <div className="text-xs text-[#949BAC]">
                            — Secondary School Academic & CCA Mentors Feedback (2022–2025)
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
