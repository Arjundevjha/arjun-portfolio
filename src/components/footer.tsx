"use client"

import { useState } from "react"
import { Github, Linkedin, Mail, ArrowUpRight, Copy, Check, FileText } from "lucide-react"
import Link from "next/link"

export function Footer() {
    const [copied, setCopied] = useState(false)
    const email = "arjundevjha111@gmail.com"

    const handleCopyEmail = () => {
        navigator.clipboard.writeText(email)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    return (
        <footer id="contact" className="py-20 sm:py-28 border-t border-[#1C2230] scroll-mt-20">
            <div className="container px-4 mx-auto max-w-5xl">
                {/* Main Contact Container */}
                <div className="bg-[#0E121A] border border-[#1C2230] rounded-2xl sm:rounded-3xl p-7 sm:p-10 md:p-14">
                    <div className="max-w-2xl space-y-6">
                        <div className="flex items-center gap-2">
                            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
                            <span className="text-xs text-[#949BAC] font-medium">
                                Open to AI engineering internships
                            </span>
                        </div>

                        <h2 className="text-3xl xs:text-4xl sm:text-5xl font-bold text-[#EDEDEB] tracking-tight">
                            Let&apos;s build something <br />
                            <span className="text-emerald-400">that ships.</span>
                        </h2>

                        <p className="text-sm sm:text-base text-[#949BAC] leading-relaxed">
                            Read the one-page summary first, then dig into the deployed systems. Happy to talk cryptography, backend architecture, or AI pipelines.
                        </p>

                        {/* Direct Channels Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                            <Link
                                href="/resume.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="sm:col-span-2 min-h-[46px] inline-flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/15 border border-emerald-500/25 hover:border-emerald-500/40 text-[#EDEDEB] text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/50"
                            >
                                <div className="flex items-center gap-2.5 min-w-0">
                                    <FileText className="w-4 h-4 text-emerald-400 shrink-0" />
                                    <span>View Resume (PDF) — opens in a new tab</span>
                                </div>
                                <ArrowUpRight className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                            </Link>

                            <a
                                href={`mailto:${email}`}
                                className="min-h-[46px] inline-flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-[#141824] hover:bg-[#1A2030] active:bg-[#1A2030] border border-[#1C2230] hover:border-white/20 text-[#EDEDEB] text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/50"
                            >
                                <div className="flex items-center gap-2.5 min-w-0">
                                    <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                                    <span className="truncate">{email}</span>
                                </div>
                                <ArrowUpRight className="w-3.5 h-3.5 text-[#6B7280] shrink-0" />
                            </a>

                            <button
                                onClick={handleCopyEmail}
                                className="min-h-[46px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#EDEDEB] text-[#090B0F] font-semibold text-xs hover:bg-white active:bg-white/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/50"
                            >
                                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                                <span>{copied ? "Email Copied to Clipboard" : "Copy Email Address"}</span>
                            </button>

                            <Link
                                href="https://github.com/Arjundevjha"
                                target="_blank"
                                className="min-h-[46px] inline-flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-[#141824] hover:bg-[#1A2030] active:bg-[#1A2030] border border-[#1C2230] hover:border-white/20 text-[#EDEDEB] text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/50"
                            >
                                <div className="flex items-center gap-2.5">
                                    <Github className="w-4 h-4 text-emerald-400 shrink-0" />
                                    <span>github.com/Arjundevjha</span>
                                </div>
                                <ArrowUpRight className="w-3.5 h-3.5 text-[#6B7280] shrink-0" />
                            </Link>

                            <Link
                                href="https://www.linkedin.com/in/arjun-dev-jha/"
                                target="_blank"
                                className="min-h-[46px] inline-flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-[#141824] hover:bg-[#1A2030] active:bg-[#1A2030] border border-[#1C2230] hover:border-white/20 text-[#EDEDEB] text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/50"
                            >
                                <div className="flex items-center gap-2.5">
                                    <Linkedin className="w-4 h-4 text-emerald-400 shrink-0" />
                                    <span>LinkedIn Profile</span>
                                </div>
                                <ArrowUpRight className="w-3.5 h-3.5 text-[#6B7280] shrink-0" />
                            </Link>
                        </div>
                    </div>

                    {/* Bottom Metadata Bar */}
                    <div className="mt-10 sm:mt-12 pt-6 border-t border-[#1C2230] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#6B7280]">
                        <div>
                            Arjun Dev Jha · Anderson Serangoon Junior College (ASRJC) · Singapore
                        </div>
                        <div>
                            Portfolio Monograph · {new Date().getFullYear()}
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}
