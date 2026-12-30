"use client"

import { motion } from "framer-motion"

interface ExperienceItem {
    date: string
    duration?: string
    role: string
    organization: string
    headline: string
    scope: string
    stack: string[]
    outcomesLabel: string
    outcomes: string[]
    reference: string
    featured?: boolean
}

const experiences: ExperienceItem[] = [
    {
        date: "7–18 Dec 2026",
        duration: "2 weeks",
        role: "Intern",
        organization: "DSO National Laboratories",
        headline: "Vulnerability Scanning AI Workflow Project",
        scope: "Completed a 2-week engineering internship focused on a vulnerability scanning AI workflow project.",
        stack: ["Vulnerability Scanning", "AI Workflows", "Security Automation"],
        outcomesLabel: "Scope",
        outcomes: [
            "2-week engineering attachment at DSO National Laboratories",
            "Worked on a vulnerability scanning AI workflow project",
        ],
        reference: "Further technical details omitted pending clearance",
        featured: true,
    },
    {
        date: "May 2025",
        role: "AI Application Developer",
        organization: "Analytics Resource",
        headline: "Production GenAI Event Chatbot",
        scope: "Built and deployed a full-stack conversational AI agent for school symposium attendee enquiries with teammate Aarav Rastogi.",
        stack: ["React", "Google Gemini API", "Node.js", "Express", "Production Deployment"],
        outcomesLabel: "Deliverables",
        outcomes: [
            "Codebase audited and approved by Director Neena Bhalla",
            "Deployed to production to handle concurrent attendee queries",
            "Zero-downtime lifecycle across all symposium sessions",
        ],
        reference: "Reference: Neena Bhalla, Director",
    },
    {
        date: "March 2023",
        role: "Security Pentesting Researcher",
        organization: "Baskit.app",
        headline: "E-Commerce Web Penetration Assessment",
        scope: "Ran black-box and grey-box penetration tests across web application endpoints, session tokens, and input validation layers.",
        stack: ["Web Pentesting", "Vulnerability Assessment", "Payload Testing", "OWASP Top 10"],
        outcomesLabel: "Deliverables",
        outcomes: [
            "Discovered and documented critical input boundary vulnerabilities",
            "Wrote the technical security audit and remediation report",
            "Delivered patch recommendations to the founder",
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
                        Internships, penetration assessments, and production AI systems built for external organizations.
                    </p>
                </div>

                {/* Experience Cards Grid: Featured full-width top card + 2-column row below */}
                <div className="grid md:grid-cols-2 gap-6 sm:gap-8 mb-10 sm:mb-12">
                    {experiences.map((item, idx) => (
                        <motion.article
                            key={item.organization}
                            initial={{ opacity: 0, y: 14 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.1 }}
                            transition={{ duration: 0.35, delay: idx * 0.08 }}
                            className={`rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-colors group border ${
                                item.featured
                                    ? "md:col-span-2 bg-[#0E121A] border-emerald-500/30 hover:border-emerald-500/50"
                                    : "bg-[#0E121A] border-[#1C2230] hover:border-white/20"
                            }`}
                        >
                            {item.featured ? (
                                <div>
                                    <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                                        <span className="text-sm font-semibold text-[#EDEDEB] tracking-tight">
                                            {item.organization}
                                        </span>
                                        <span className="text-xs font-medium text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/25 tabular-nums">
                                            {item.date}
                                            {item.duration ? ` · ${item.duration}` : ""}
                                        </span>
                                    </div>

                                    <div className="grid md:grid-cols-12 gap-6 md:gap-8 items-start">
                                        <div className="md:col-span-7 space-y-4">
                                            <div>
                                                <div className="text-xs font-medium text-emerald-400 mb-1">
                                                    {item.role}
                                                </div>
                                                <h3 className="text-xl sm:text-2xl font-bold text-[#EDEDEB] group-hover:text-white transition-colors">
                                                    {item.headline}
                                                </h3>
                                            </div>

                                            <p className="text-xs sm:text-sm text-[#949BAC] leading-relaxed">
                                                {item.scope}
                                            </p>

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
                                        </div>

                                        <div className="md:col-span-5 flex flex-col justify-between h-full">
                                            <div className="space-y-2.5">
                                                <div className="text-xs font-semibold text-[#6B7280] uppercase tracking-wider">
                                                    {item.outcomesLabel}
                                                </div>
                                                <ul className="space-y-2">
                                                    {item.outcomes.map((outcome, oIdx) => (
                                                        <li
                                                            key={oIdx}
                                                            className="flex items-start gap-2.5 text-xs text-[#EDEDEB]/90 leading-relaxed"
                                                        >
                                                            <span
                                                                aria-hidden="true"
                                                                className="mt-2 h-1.5 w-1.5 rounded-full bg-emerald-400/80 shrink-0"
                                                            />
                                                            <span>{outcome}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>

                                            <div className="mt-6 pt-4 border-t border-[#1C2230] text-xs text-[#6B7280]">
                                                {item.reference}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <>
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between gap-2">
                                            <span className="text-sm font-semibold text-[#EDEDEB] tracking-tight">
                                                {item.organization}
                                            </span>

                                            <span className="text-xs text-[#949BAC] bg-[#141824] px-2.5 py-1 rounded-full border border-[#1C2230] tabular-nums">
                                                {item.date}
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
                                                {item.outcomesLabel}
                                            </div>
                                            <ul className="space-y-2">
                                                {item.outcomes.map((outcome, oIdx) => (
                                                    <li
                                                        key={oIdx}
                                                        className="flex items-start gap-2.5 text-xs text-[#EDEDEB]/90 leading-relaxed"
                                                    >
                                                        <span
                                                            aria-hidden="true"
                                                            className="mt-2 h-1.5 w-1.5 rounded-full bg-emerald-400/80 shrink-0"
                                                        />
                                                        <span>{outcome}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>

                                    <div className="mt-6 pt-4 border-t border-[#1C2230] text-xs text-[#6B7280]">
                                        {item.reference}
                                    </div>
                                </>
                            )}
                        </motion.article>
                    ))}
                </div>

                {/* Mentor Feedback Pull-Quote */}
                <div className="bg-[#0E121A] border border-[#1C2230] rounded-2xl p-6 sm:p-8">
                    <div className="border-l-2 border-emerald-500/60 pl-5">
                        <blockquote className="text-sm sm:text-base text-[#EDEDEB] italic leading-relaxed mb-2 font-normal">
                            &quot;Keen to acquire new knowledge, does not hesitate to seek clarification. Possesses great depth of mathematical &amp; technical thinking which he proactively shares with peers.&quot;
                        </blockquote>
                        <div className="text-xs text-[#949BAC]">
                            Secondary school academic and CCA mentors, 2022 to 2025
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
