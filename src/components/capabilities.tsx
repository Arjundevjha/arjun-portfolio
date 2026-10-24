"use client"

import { motion } from "framer-motion"
import { Code, Sparkles, Shield, Cpu } from "lucide-react"

const capabilities = [
    {
        title: "Software & Systems",
        icon: Code,
        summary: "Full-stack web runtimes, microservices, and persistent backend architectures designed for reliability and clean separation of concerns.",
        technologies: [
            "React",
            "Next.js",
            "TypeScript",
            "Python",
            "FastAPI",
            "Node.js",
            "SQL & Databases",
            "Git & CI/CD",
        ],
    },
    {
        title: "Artificial Intelligence",
        icon: Sparkles,
        summary: "Autonomous agentic reasoning, multimodal LLM pipelines, prompt engineering, and predictive machine learning models.",
        technologies: [
            "Google Gemini API",
            "Agentic AI Workflows",
            "Prompt Engineering",
            "Scikit-Learn",
            "Data Analytics",
            "Context Optimization",
        ],
    },
    {
        title: "Cybersecurity & Cryptography",
        icon: Shield,
        summary: "Web application penetration testing, vulnerability assessment, payload crafting, and mathematically verified cipher engines.",
        technologies: [
            "Web Penetration Testing",
            "Vulnerability Assessment",
            "Sentinel CTF (2nd Runner-Up)",
            "Classical & Modern Crypto",
            "OWASP Top 10",
            "IIT Jodhpur Certifications",
        ],
    },
    {
        title: "Autonomous Robotics & Algorithms",
        icon: Cpu,
        summary: "Autonomous hardware navigation, sensory feedback loops, competition mission planning, and algorithmic problem-solving routines.",
        technologies: [
            "LEGO EV3 & Spike Prime",
            "Algorithmic Thinking",
            "Autonomous Navigation",
            "World Robot Games (Top 16)",
            "Sensory Integration",
            "Logic Optimization",
        ],
    },
]

export function Capabilities() {
    return (
        <section id="capabilities" className="py-16 sm:py-24 border-t border-[#1C2230] scroll-mt-20">
            <div className="container px-4 mx-auto max-w-5xl">
                {/* Section Header */}
                <div className="mb-10 sm:mb-14">
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#EDEDEB] mb-2">
                        Engineering Capabilities & Stack
                    </h2>
                    <p className="text-sm sm:text-base text-[#949BAC] max-w-2xl">
                        Technical proficiencies proven across national CTF competitions, production web applications, and autonomous robotics leagues.
                    </p>
                </div>

                {/* 4 Systems Blocks */}
                <div className="grid md:grid-cols-2 gap-5 sm:gap-6">
                    {capabilities.map((item, idx) => {
                        const Icon = item.icon
                        return (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 14 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.1 }}
                                transition={{ duration: 0.35, delay: idx * 0.08 }}
                                className="bg-[#0E121A] border border-[#1C2230] hover:border-white/20 rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-colors group"
                            >
                                <div>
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
                                </div>

                                <div className="pt-4 border-t border-[#1C2230]">
                                    <div className="text-[11px] font-semibold text-[#6B7280] uppercase tracking-wider mb-2.5">
                                        Core Stack & Tools
                                    </div>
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
            </div>
        </section>
    )
}
