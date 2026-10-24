"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { ImageIcon } from "lucide-react"
import { ImageModal } from "@/components/image-modal"

interface Milestone {
    year: string
    title: string
    category: string
    description: string
    highlight?: boolean
    images?: string[]
}

const timelineData: {
    year: string
    tag: string
    milestones: Milestone[]
}[] = [
    {
        year: "2026",
        tag: "Competitive Informatics & JC",
        milestones: [
            {
                year: "2026",
                title: "Sentinel Cyber Sports Day CTF Challenge (2nd Runner-Up)",
                category: "Cybersecurity & CTF",
                description: "2nd Runner-Up team (3rd place) in the national Sentinel Cyber Sports Day CTF Challenge 2026 organized by the Digital and Intelligence Service (DIS) / MINDEF.",
                highlight: true,
                images: ["/certificates/Sentinel-Cyber-Sports-Day-CTF-Challenge-2026.png"],
            },
            {
                year: "2026",
                title: "National Olympiad in Informatics (NOI) — Participation",
                category: "Competitive Programming",
                description: "National algorithmic programming competition solving advanced graph theory and dynamic programming challenges. Certificate of Participation.",
                images: ["/certificates/NOI-2026-cert-participation.png"],
            },
            {
                year: "2026",
                title: "Canadian Computing Competition (CCC) — Participation",
                category: "Informatics",
                description: "International competition administered by the University of Waterloo. Certificate of Participation.",
                images: ["/certificates/CCC-2026-cert-participation.png"],
            },
        ],
    },
    {
        year: "2025",
        tag: "Olympiads & Academic Milestones",
        milestones: [
            {
                year: "2025",
                title: "Singapore Mathematical Olympiad (SMO) Senior Bronze",
                category: "Mathematics",
                description: "Recognized among the top mathematics students nationally.",
                highlight: true,
                images: ["/certificates/SMO-senior-bronze-award-2025.png"],
            },
            {
                year: "2025",
                title: "Singapore Informatics League Bronze Award",
                category: "Informatics",
                description: "Team and individual competitive algorithmic programming.",
                highlight: true,
                images: ["/certificates/Singapore Informatics League-bronze.png"],
            },
            {
                year: "2025",
                title: "Singapore Junior Chemistry Olympiad (SJChO) — Participation",
                category: "Natural Sciences",
                description: "Advanced theory and experimental problem solving. Certificate of Participation.",
                images: ["/certificates/Singapore-Junior-Chemistry-Olympiad-participation-2025.png"],
            },
            {
                year: "2025",
                title: "STEM Challenge Merit Award (Inter-class)",
                category: "Engineering",
                description: "Design and construction of applied engineering solutions.",
                images: ["/certificates/STEM-Challenge-St-hildas-secondary-school-interclass-merit-award-2025.png"],
            },
            {
                year: "2025",
                title: "Edusave Academic Achievement & Bedok CCC Merit Award",
                category: "Academic",
                description: "Top scholastic achievement recognition.",
                images: [
                    "/certificates/Edusave-cert-of-academic-achievement-2025.png",
                    "/certificates/Bedok CCC Education Merit award-2025.png",
                ],
            },
            {
                year: "2025",
                title: "NOI December Training 2025",
                category: "Informatics Training",
                description: "Intensive training camp for competitive algorithmic contest preparation.",
                images: ["/certificates/NOI-Dec_course-Training.png"],
            },
        ],
    },
    {
        year: "2024",
        tag: "International Robotics & Quantitative Math",
        milestones: [
            {
                year: "2024",
                title: "World Robot Games (WRG) International — Top 16",
                category: "Robotics",
                description: "Autonomous robotics competition competing against international teams, achieving Top 16 in competition events.",
                highlight: true,
                images: ["/certificates/WRG-cert-participation.png"],
            },
            {
                year: "2024",
                title: "SWIFT Explorer Merit Award Finalist",
                category: "App Development",
                description: "Elderly hawker centre assistant app built for iOS.",
                images: ["/certificates/swift-app-demo.png"],
            },
            {
                year: "2024",
                title: "Infocomm (Robotics) Club Exco & 39 VIA Community Hours",
                category: "Leadership & Service",
                description: "Mentored junior students and organized team training.",
            },
            {
                year: "2024",
                title: "3D Printing Drone Airframe Competition — Participation",
                category: "CAD & Prototyping",
                description: "Custom CAD aerodynamic drone housing fabrication. Certificate of Participation.",
                images: ["/certificates/3D Printing Drone Airfrae competition-cert-participation.png"],
            },
            {
                year: "2024",
                title: "Talent Development Programme in Mathematics (Barclays Bank)",
                category: "Quantitative Math",
                description: "Selected for the Nellie Mitchell Talent Development Programme in Mathematics from St. Hilda's Secondary School, participating in the Barclays Bank financial mathematics and quantitative thinking program.",
                images: [
                    "/certificates/Nellie-Mittchell-talent-development-programme-mathematics-barclays-bank-2024.png",
                ],
            },
            {
                year: "2024",
                title: "Singapore Mathematical Olympiad (SMO) Senior — Participation",
                category: "Mathematics",
                description: "Competed in the national Singapore Mathematical Olympiad (SMO) Senior category. Certificate of Participation.",
                images: [
                    "/certificates/SMO-senior-participation-2024.png",
                ],
            },
        ],
    },
    {
        year: "2023",
        tag: "National Robotics & Full-Stack Development",
        milestones: [
            {
                year: "2023",
                title: "NRC CoderZ Top 8 National Team & Top 5 Individual",
                category: "Robotics Simulation",
                description: "National Robotics Competition virtual algorithmic navigation challenge.",
                highlight: true,
                images: ["/certificates/NRC-cert-participation.png"],
            },
            {
                year: "2023",
                title: "SMO Junior Honourable Mention",
                category: "Mathematics",
                description: "Singapore Mathematical Olympiad junior category.",
                images: ["/certificates/SMO-junior-honourable-mention-2023.png"],
            },
            {
                year: "2023",
                title: "MIT Machine Learning & Full Stack Certifications",
                category: "Computer Science",
                description: "Data science and web system architecture practical courses.",
                images: ["/certificates/MIT-cert.png", "/certificates/full-stack-cert.png"],
            },
        ],
    },
    {
        year: "2022",
        tag: "Cybersecurity Certifications",
        milestones: [
            {
                year: "2022",
                title: "IIT Jodhpur: Cyber Samurai (Defensive Security)",
                category: "Cybersecurity",
                description: "Network defense, hardening, cryptography, and traffic analysis.",
                highlight: true,
                images: ["/certificates/IIT-samuri-defensive-security.png"],
            },
            {
                year: "2022",
                title: "IIT Jodhpur: Cyber Guru (Offensive Security)",
                category: "Cybersecurity",
                description: "Ethical hacking, payload crafting, and vulnerability exploitation.",
                highlight: true,
                images: ["/certificates/IIT-guru-offensive-security.png"],
            },
        ],
    },
]

export function Journey() {
    const [selectedYear, setSelectedYear] = useState<string>("ALL")
    const [modalOpen, setModalOpen] = useState(false)
    const [modalImages, setModalImages] = useState<string[]>([])
    const [modalTitle, setModalTitle] = useState("")

    const handleViewCert = (item: Milestone) => {
        if (!item.images || item.images.length === 0) return
        setModalImages(item.images)
        setModalTitle(item.title)
        setModalOpen(true)
    }

    const filteredTimeline =
        selectedYear === "ALL"
            ? timelineData
            : timelineData.filter((t) => t.year === selectedYear)

    return (
        <section id="achievements" className="py-16 sm:py-24 border-t border-[#1C2230] scroll-mt-20">
            <div className="container px-4 mx-auto max-w-5xl">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-14">
                    <div>
                        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#EDEDEB] mb-2">
                            Achievements & Milestones
                        </h2>
                        <p className="text-sm sm:text-base text-[#949BAC] max-w-xl">
                            National informatics competitions, mathematical olympiads, cybersecurity CTFs, and autonomous robotics leagues.
                        </p>
                    </div>

                    {/* Year Filter Pills */}
                    <div className="flex items-center gap-1.5 p-1 rounded-full bg-[#0E121A] border border-[#1C2230] overflow-x-auto no-scrollbar max-w-full">
                        {["ALL", "2026", "2025", "2024", "2023", "2022"].map((yr) => (
                            <button
                                key={yr}
                                onClick={() => setSelectedYear(yr)}
                                className={`px-3 py-1 rounded-full text-xs font-medium transition-all shrink-0 min-h-[34px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/50 ${
                                    selectedYear === yr
                                        ? "bg-white/[0.1] text-[#EDEDEB] border border-white/10 shadow-sm"
                                        : "text-[#949BAC] hover:text-[#EDEDEB] hover:bg-white/[0.04]"
                                }`}
                            >
                                {yr}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Timeline Flow */}
                <div className="space-y-12 relative border-l border-[#1C2230] ml-3 sm:ml-4 pl-6 sm:pl-8">
                    {filteredTimeline.map((block, bIdx) => (
                        <motion.div
                            key={block.year}
                            initial={{ opacity: 0, x: -12 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.1 }}
                            transition={{ duration: 0.35, delay: bIdx * 0.08 }}
                            className="relative"
                        >
                            {/* Timeline Node */}
                            <div className="absolute -left-6 sm:-left-8 -translate-x-1/2 top-1 h-3.5 w-3.5 rounded-full bg-[#090B0F] border-2 border-emerald-500" />

                            {/* Year Header */}
                            <div className="mb-5">
                                <span className="text-2xl sm:text-3xl font-bold text-[#EDEDEB] mr-3">
                                    {block.year}
                                </span>
                                <span className="text-xs text-[#6B7280]">
                                    {block.tag}
                                </span>
                            </div>

                            {/* Milestones Grid */}
                            <div className="grid sm:grid-cols-2 gap-4">
                                {block.milestones.map((item, mIdx) => {
                                    const hasCert = item.images && item.images.length > 0
                                    return (
                                        <div
                                            key={mIdx}
                                            role={hasCert ? "button" : undefined}
                                            tabIndex={hasCert ? 0 : undefined}
                                            aria-label={hasCert ? `View certificate for ${item.title}` : undefined}
                                            onKeyDown={(e) => {
                                                if (hasCert && (e.key === "Enter" || e.key === " ")) {
                                                    e.preventDefault()
                                                    handleViewCert(item)
                                                }
                                            }}
                                            onClick={() => hasCert && handleViewCert(item)}
                                            className={`bg-[#0E121A] border border-[#1C2230] p-5 rounded-xl flex flex-col justify-between transition-all text-left ${
                                                hasCert
                                                    ? "cursor-pointer hover:border-white/20 hover:bg-[#121620] active:bg-[#121620] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/50 group"
                                                    : ""
                                            } ${item.highlight ? "border-emerald-500/30" : ""}`}
                                        >
                                            <div>
                                                <div className="flex items-center justify-between gap-2 mb-2">
                                                    <span className="text-[11px] text-[#6B7280] uppercase tracking-wider">
                                                        {item.category}
                                                    </span>
                                                    {hasCert && (
                                                        <span className="text-xs text-emerald-400 group-hover:text-emerald-300 font-medium flex items-center gap-1 shrink-0">
                                                            <ImageIcon className="w-3 h-3" />
                                                            <span>Verify Credential ↗</span>
                                                        </span>
                                                    )}
                                                </div>

                                                <h4 className="text-sm sm:text-base font-bold text-[#EDEDEB] group-hover:text-white transition-colors mb-1.5">
                                                    {item.title}
                                                </h4>

                                                <p className="text-xs text-[#949BAC] leading-relaxed">
                                                    {item.description}
                                                </p>
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Modal */}
            <ImageModal
                images={modalImages}
                title={modalTitle}
                isOpen={modalOpen}
                onClose={() => setModalOpen(false)}
            />
        </section>
    )
}
