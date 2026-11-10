"use client"

import { motion, AnimatePresence } from "framer-motion"
import { X, ChevronLeft, ChevronRight } from "lucide-react"
import { useState, useEffect, useCallback } from "react"
import Image from "next/image"

interface ImageModalProps {
    images: string[]
    title: string
    isOpen: boolean
    onClose: () => void
    captions?: string[]
    initialIndex?: number
}

export function ImageModal({ images, title, isOpen, onClose, captions, initialIndex = 0 }: ImageModalProps) {
    const [currentIndex, setCurrentIndex] = useState(initialIndex)
    const [touchStartX, setTouchStartX] = useState<number | null>(null)
    const [wasOpen, setWasOpen] = useState(isOpen)

    // Reset to the requested slide when the modal transitions from closed to open.
    if (isOpen !== wasOpen) {
        setWasOpen(isOpen)
        if (isOpen) {
            setCurrentIndex(initialIndex)
        }
    }

    const handlePrev = useCallback(() => {
        setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))
    }, [images.length])

    const handleNext = useCallback(() => {
        setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))
    }, [images.length])

    const handleTouchStart = (e: React.TouchEvent) => {
        setTouchStartX(e.touches[0].clientX)
    }

    const handleTouchEnd = (e: React.TouchEvent) => {
        if (touchStartX === null || images.length <= 1) return
        const touchEndX = e.changedTouches[0].clientX
        const diffX = touchStartX - touchEndX

        if (diffX > 50) {
            handleNext()
        } else if (diffX < -50) {
            handlePrev()
        }
        setTouchStartX(null)
    }

    useEffect(() => {
        if (!isOpen) {
            return
        }

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose()
            if (e.key === "ArrowLeft") handlePrev()
            if (e.key === "ArrowRight") handleNext()
        }

        document.addEventListener("keydown", handleKeyDown)
        document.body.style.overflow = "hidden"

        return () => {
            document.removeEventListener("keydown", handleKeyDown)
            document.body.style.overflow = ""
        }
    }, [isOpen, onClose, handlePrev, handleNext])

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
                    onClick={onClose}
                >
                    {/* Backdrop */}
                    <div className="absolute inset-0 bg-[#090B0F]/90 backdrop-blur-xl" />

                    {/* Content Frame */}
                    <motion.div
                        initial={{ scale: 0.97, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.97, opacity: 0 }}
                        transition={{ duration: 0.18, ease: "easeOut" }}
                        role="dialog"
                        aria-modal="true"
                        aria-label={`${title} — artifact viewer`}
                        className="relative max-w-4xl w-full max-h-[94vh] sm:max-h-[90vh] bg-[#0E121A] border border-[#1C2230] rounded-2xl p-4 sm:p-6 flex flex-col items-center shadow-[0_24px_64px_rgba(0,0,0,0.85)] z-10"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Header Bar */}
                        <div className="w-full flex items-center justify-between pb-3 mb-3 border-b border-[#1C2230]">
                            <h3 className="text-sm font-semibold text-[#EDEDEB] truncate max-w-[240px] xs:max-w-md sm:max-w-xl">
                                {title}
                            </h3>

                            <button
                                onClick={onClose}
                                className="h-9 w-9 flex items-center justify-center rounded-lg text-[#949BAC] hover:text-[#EDEDEB] hover:bg-white/5 active:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/50"
                                aria-label="Close modal"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Image Viewer Container */}
                        <div
                            onTouchStart={handleTouchStart}
                            onTouchEnd={handleTouchEnd}
                            className="relative w-full flex items-center justify-center min-h-[220px] sm:min-h-[280px] max-h-[62vh] sm:max-h-[68vh] p-2 rounded-xl bg-[#141824] border border-[#1C2230] touch-pan-y"
                        >
                            {images.length > 1 && (
                                <button
                                    onClick={handlePrev}
                                    className="absolute left-3 z-30 bg-[#090B0F]/90 hover:bg-white hover:text-[#090B0F] border border-[#1C2230] text-[#EDEDEB] rounded-full h-10 w-10 flex items-center justify-center transition-all shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/50"
                                    aria-label="Previous artifact"
                                >
                                    <ChevronLeft className="w-5 h-5" />
                                </button>
                            )}

                            <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] max-h-[58vh] sm:max-h-[64vh] rounded-lg overflow-hidden flex items-center justify-center bg-black/30">
                                {images[currentIndex]?.endsWith(".mp4") ? (
                                    <video
                                        key={images[currentIndex]}
                                        src={images[currentIndex]}
                                        controls
                                        autoPlay
                                        playsInline
                                        className="w-full h-full max-h-[58vh] sm:max-h-[64vh] object-contain rounded-lg"
                                    />
                                ) : (
                                    <Image
                                        src={images[currentIndex]}
                                        alt={`${title} - view ${currentIndex + 1}`}
                                        fill
                                        unoptimized={images[currentIndex]?.startsWith("http")}
                                        className="object-contain rounded-lg"
                                        sizes="(max-width: 768px) 100vw, 850px"
                                        priority
                                    />
                                )}
                            </div>

                            {images.length > 1 && (
                                <button
                                    onClick={handleNext}
                                    className="absolute right-3 z-30 bg-[#090B0F]/90 hover:bg-white hover:text-[#090B0F] border border-[#1C2230] text-[#EDEDEB] rounded-full h-10 w-10 flex items-center justify-center transition-all shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/50"
                                    aria-label="Next artifact"
                                >
                                    <ChevronRight className="w-5 h-5" />
                                </button>
                            )}
                        </div>

                        {/* Curatorial Caption */}
                        {captions && captions[currentIndex] && (
                            <div className="w-full text-center px-4 py-2 text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-lg mt-3">
                                {captions[currentIndex]}
                            </div>
                        )}

                        {/* Footer Indicator & Pagination */}
                        <div className="w-full flex items-center justify-between pt-3 mt-2 border-t border-[#1C2230] text-xs text-[#6B7280]">
                            <div className="hidden sm:block">
                                Esc to close · Arrow keys to navigate
                            </div>

                            {images.length > 1 && (
                                <div className="flex items-center gap-1.5 mx-auto sm:mx-0">
                                    {images.map((_, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => setCurrentIndex(idx)}
                                            className={`h-2 rounded-full transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-emerald-500/50 ${
                                                idx === currentIndex
                                                    ? "bg-emerald-400 w-5"
                                                    : "bg-[#1C2230] hover:bg-[#6B7280] w-2"
                                            }`}
                                            aria-label={`Go to slide ${idx + 1}`}
                                        />
                                    ))}
                                </div>
                            )}

                            <div className="ml-auto sm:ml-0 font-medium tabular-nums">
                                {currentIndex + 1} / {images.length}
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
