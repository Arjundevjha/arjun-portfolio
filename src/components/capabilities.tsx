"use client"

import { motion } from "framer-motion"
import { Code, Shield, Sparkles, Calculator } from "lucide-react"

const capabilities = [
    {
        title: "Systems & Backend",
        icon: Code,
        summary: "Typed service layers, relational data models, and deployment pipelines built to stay observable and testable.",
        technologies: [
            "TypeScript",
            "Next.js / React",
            "Python",
            "FastAPI",
            "Node.js",
            "PostgreSQL / Supabase",
            "Drizzle ORM",
            "Git & CI/CD",
        ],
    },
    {
        title: "Security & Cryptography",
        icon: Shield,
        summary: "Authorised application testing, CTF operations, and cipher implementations written from the primitives up — AES, RSA, and the classical systems.",
        technologies: [
            "Web App Pentesting",
            "OWASP Top 10",
            "Classical & Modern Ciphers",
            "AES / RSA",
            "Network & File Forensics",
            "Pytest",
            "Pylint 10.00/10",
        ],
    },
    {
        title: "Agentic AI Systems",
        icon: Sparkles,
        summary: "Multi-stage LLM pipelines with model routing, structured outputs, and graceful degradation when a provider rate-limits.",
        technologies: [
            "Google Gemini API",
            "Groq Model Pooling",
            "Multi-stage Prompting",
            "Structured JSON Output",
            "Supabase Auth",
            "Scikit-Learn",
        ],
    },
]

export function Capabilities() {
    return (
        <section id="capabilities" className="py-16 sm:py-24 border-t border-[#1C2230] scroll-mt-20">
            <div className="container px-4 mx-auto max-w-5xl">
                <div className="mb-10 sm:mb-12">
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#EDEDEB] mb-2">
                        Technical Stack
                    </h2>
                    <p className="text-sm sm:text-base text-[#949BAC] max-w-2xl">
                        Three disciplines, each backed by shipped code rather than a proficiency slider.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-5 sm:gap-6">
                    {capabilities.map((item, idx) => {
                        const Icon = item.icon
                        return (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, y: 14 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.1 }}
                                transition={{ duration: 0.35, delay: idx * 0.08 }}
                                className="bg-[#0E121A] border border-[#1C2230] hover:border-white/20 rounded-2xl p-6 sm:p-7 flex flex-col transition-colors group"
                            >
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="p-2 rounded-lg bg-[#141824] border border-[#1C2230] text-emerald-400 group-hover:border-emerald-500/30 transition-colors">
                                        <Icon className="w-5 h-5" />
                                    </div>
                                    <h3 className="text-lg font-bold text-[#EDEDEB]">
                                        {item.title}
                                    </h3>
                                </div>

                                <p className="text-xs sm:text-sm text-[#949BAC] leading-relaxed mb-6">
                                    {item.summary}
                                </p>

                                <div className="mt-auto pt-4 border-t border-[#1C2230]">
                                    <div className="flex flex-wrap gap-1.5">
                                        {item.technologies.map((tech) => (
                                            <span
                                                key={tech}
                                                className="px-2.5 py-1 rounded-md bg-[#141824] border border-[#1C2230] text-xs text-[#EDEDEB]/90"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        )
                    })}
                </div>

                <div className="mt-6 flex items-start gap-2.5 text-xs text-[#6B7280]">
                    <Calculator className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                    <p className="max-w-3xl leading-relaxed">
                        Adjacent foundations: Olympiad mathematics (SMO Senior Bronze), competitive programming in C++ (NOI training), and autonomous robotics (World Robot Games Top 16).
                    </p>
                </div>
            </div>
        </section>
    )
}
