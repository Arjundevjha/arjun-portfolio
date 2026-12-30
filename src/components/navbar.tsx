"use client"

import * as React from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { Menu, X, ArrowUpRight, ChevronRight, FileText } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

const navItems = [
    { name: "Academic", href: "#academic" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Stack", href: "#capabilities" },
    { name: "Achievements", href: "#achievements" },
    { name: "Contact", href: "#contact" },
]

const RESUME_HREF = "/resume.pdf"

export function Navbar() {
    const [activeSegment, setActiveSegment] = React.useState("about")
    const [isScrolled, setIsScrolled] = React.useState(false)
    const [mobileOpen, setMobileOpen] = React.useState(false)
    const isClickScrolling = React.useRef(false)
    const scrollTimeoutRef = React.useRef<NodeJS.Timeout | null>(null)

    // Clear legacy hash and ensure reloads always start at top of page
    React.useEffect(() => {
        if (typeof window !== "undefined") {
            if ("scrollRestoration" in window.history) {
                window.history.scrollRestoration = "manual"
            }
            if (window.location.hash) {
                window.history.replaceState(null, "", window.location.pathname)
                window.scrollTo({ top: 0, left: 0, behavior: "instant" })
            }
        }
    }, [])

    const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault()
        setMobileOpen(false)
        const targetId = href.replace("#", "")
        const element = document.getElementById(targetId)
        if (element) {
            isClickScrolling.current = true
            setActiveSegment(targetId)
            if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current)

            element.scrollIntoView({ behavior: "smooth" })

            scrollTimeoutRef.current = setTimeout(() => {
                isClickScrolling.current = false
            }, 850)
        }
    }

    const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault()
        setMobileOpen(false)
        isClickScrolling.current = true
        setActiveSegment("about")
        if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current)

        window.scrollTo({ top: 0, behavior: "smooth" })

        scrollTimeoutRef.current = setTimeout(() => {
            isClickScrolling.current = false
        }, 850)
    }

    React.useEffect(() => {
        if (mobileOpen) {
            document.body.style.overflow = "hidden"
        } else {
            document.body.style.overflow = ""
        }
        return () => {
            document.body.style.overflow = ""
        }
    }, [mobileOpen])

    React.useEffect(() => {
        let ticking = false

        const updateActiveSection = () => {
            setIsScrolled(window.scrollY > 24)

            if (isClickScrolling.current) {
                ticking = false
                return
            }

            const scrollPosition = window.innerHeight + window.scrollY
            const documentHeight = document.documentElement.scrollHeight
            
            if (scrollPosition >= documentHeight - 70) {
                setActiveSegment("contact")
                ticking = false
                return
            }

            if (window.scrollY < 120) {
                setActiveSegment("about")
                ticking = false
                return
            }

            const navOffset = 90
            const viewportHeight = window.innerHeight

            let maxCoverage = 0
            let dominantSection = ""

            for (const item of navItems) {
                const sectionId = item.href.replace("#", "")
                const element = document.getElementById(sectionId)
                if (!element) continue

                const rect = element.getBoundingClientRect()
                const visibleTop = Math.max(navOffset, rect.top)
                const visibleBottom = Math.min(viewportHeight, rect.bottom)
                const visibleHeight = Math.max(0, visibleBottom - visibleTop)

                if (visibleHeight > maxCoverage) {
                    maxCoverage = visibleHeight
                    dominantSection = sectionId
                }
            }

            if (dominantSection) {
                setActiveSegment(dominantSection)
            }
            ticking = false
        }

        const handleScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(updateActiveSection)
                ticking = true
            }
        }

        window.addEventListener("scroll", handleScroll, { passive: true })
        updateActiveSection()
        return () => {
            window.removeEventListener("scroll", handleScroll)
            if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current)
        }
    }, [])

    return (
        <>
            {/* Mobile Backdrop Overlay */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        onClick={() => setMobileOpen(false)}
                        className="fixed inset-0 bg-[#090B0F]/80 backdrop-blur-md z-40 md:hidden pointer-events-auto"
                        aria-hidden="true"
                    />
                )}
            </AnimatePresence>

            <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-3 sm:pt-4 pointer-events-none">
                <div
                    className={cn(
                        "w-full max-w-5xl transition-all duration-300 pointer-events-auto flex items-center justify-between px-4 sm:px-6 py-2.5 rounded-full border",
                        isScrolled
                            ? "bg-[#0E121A]/85 backdrop-blur-xl border-[#1C2230] shadow-[0_12px_36px_rgba(0,0,0,0.55)]"
                            : "bg-[#0E121A]/50 backdrop-blur-md border-white/[0.08]"
                    )}
                >
                    {/* Logo & Identity */}
                    <Link
                        href="#about"
                        onClick={handleLogoClick}
                        className="flex items-center gap-2 group text-sm tracking-tight text-[#EDEDEB] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/50 rounded-lg py-0.5"
                    >
                        <span className="font-semibold tracking-tight text-sm text-[#EDEDEB]">Arjun Dev Jha</span>
                        <span className="hidden sm:inline-block text-[11px] text-[#949BAC] pl-1 font-normal">
                            · AI Engineer
                        </span>
                    </Link>

                    {/* Desktop Nav Items */}
                    <nav className="hidden md:flex items-center gap-1 sm:gap-1.5">
                        {navItems.map((item) => {
                            const isActive = activeSegment === item.href.substring(1)
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={(e) => handleNavClick(e, item.href)}
                                    aria-current={isActive ? "true" : undefined}
                                    className={cn(
                                        "px-3 py-1 text-xs tracking-tight rounded-full transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/50",
                                        isActive
                                            ? "text-[#EDEDEB] bg-white/[0.08] font-medium border border-white/[0.12] shadow-sm"
                                            : "text-[#949BAC] hover:text-[#EDEDEB] hover:bg-white/[0.04]"
                                    )}
                                >
                                    {item.name}
                                </Link>
                            )
                        })}
                    </nav>

                    {/* Right Action */}
                    <div className="hidden sm:flex items-center gap-2">
                        <Link
                            href={RESUME_HREF}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#EDEDEB] bg-white/[0.08] hover:bg-white/[0.14] border border-white/[0.12] rounded-full px-3 py-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/50 min-h-[32px]"
                        >
                            <FileText className="w-3.5 h-3.5 text-emerald-400" />
                            <span>Resume (PDF)</span>
                        </Link>
                        <Link
                            href="https://github.com/Arjundevjha"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs text-[#949BAC] hover:text-[#EDEDEB] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/50 rounded-lg py-1 px-2 hover:bg-white/[0.04]"
                        >
                            <span>GitHub</span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-[#6B7280]" />
                        </Link>
                    </div>

                    {/* Mobile Menu Button (44px min tap area) */}
                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="md:hidden h-10 w-10 flex items-center justify-center rounded-full text-[#949BAC] hover:text-[#EDEDEB] hover:bg-white/[0.06] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/50"
                        aria-label="Toggle navigation menu"
                        aria-expanded={mobileOpen}
                    >
                        {mobileOpen ? <X className="w-5 h-5 text-[#EDEDEB]" /> : <Menu className="w-5 h-5" />}
                    </button>
                </div>

                {/* Mobile Dropdown Drawer */}
                <AnimatePresence>
                    {mobileOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -8, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -8, scale: 0.98 }}
                            transition={{ duration: 0.18, ease: "easeOut" }}
                            className="md:hidden absolute top-[64px] left-4 right-4 bg-[#0E121A]/95 backdrop-blur-2xl border border-[#1C2230] rounded-2xl p-3 shadow-[0_20px_50px_rgba(0,0,0,0.85)] pointer-events-auto flex flex-col gap-1 z-50 max-h-[calc(100dvh-5.5rem)] overflow-y-auto"
                        >
                            <div className="px-3 py-1 text-[11px] text-[#6B7280] uppercase tracking-wider border-b border-[#1C2230] mb-1">
                                Navigation
                            </div>

                            {navItems.map((item) => {
                                const isActive = activeSegment === item.href.substring(1)
                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        onClick={(e) => handleNavClick(e, item.href)}
                                        aria-current={isActive ? "true" : undefined}
                                        className={cn(
                                            "min-h-[44px] px-3.5 py-2.5 text-sm rounded-xl transition-all flex items-center justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/50",
                                            isActive
                                                ? "bg-white/[0.08] text-[#EDEDEB] font-medium border border-white/[0.12]"
                                                : "text-[#949BAC] hover:text-[#EDEDEB] hover:bg-white/[0.04]"
                                        )}
                                    >
                                        <span>{item.name}</span>
                                        {isActive ? (
                                            <span className="text-[10px] text-emerald-400 font-medium px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">
                                                Active
                                            </span>
                                        ) : (
                                            <ChevronRight className="w-4 h-4 text-[#6B7280]" />
                                        )}
                                    </Link>
                                )
                            })}

                            <div className="pt-2 mt-1 border-t border-[#1C2230] px-1 flex flex-col gap-1">
                                <Link
                                    href={RESUME_HREF}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => setMobileOpen(false)}
                                    className="min-h-[44px] text-sm font-medium text-[#EDEDEB] bg-white/[0.08] border border-white/[0.12] flex items-center justify-between py-2 px-3 rounded-lg hover:bg-white/[0.12] transition-colors w-full"
                                >
                                    <span className="flex items-center gap-2">
                                        <FileText className="w-4 h-4 text-emerald-400" />
                                        <span>View Resume (PDF)</span>
                                    </span>
                                    <ArrowUpRight className="w-3.5 h-3.5 text-[#949BAC]" />
                                </Link>
                                <Link
                                    href="https://github.com/Arjundevjha"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => setMobileOpen(false)}
                                    className="min-h-[42px] text-xs text-[#949BAC] hover:text-[#EDEDEB] flex items-center justify-between py-1 px-2.5 rounded-lg hover:bg-white/[0.04] transition-colors w-full"
                                >
                                    <span>github.com/Arjundevjha</span>
                                    <ArrowUpRight className="w-3.5 h-3.5 text-[#6B7280]" />
                                </Link>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </header>
        </>
    )
}
