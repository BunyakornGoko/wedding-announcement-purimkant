"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { X } from "lucide-react"
import { useLenis } from "@/components/smooth-scroll-provider"

const photos = [
  { src: "/wedding2.JPG", caption: "จ๊ะเอ๋ ♡", rotate: -4, offset: "md:mt-0" },
  { src: "/wedding1.JPG", caption: "ทุกช่วงเวลาที่มีเธอ", rotate: 3, offset: "mt-10 md:mt-16" },
  { src: "/wedding3.JPG", caption: "ยิ้มไปด้วยกัน", rotate: -2, offset: "md:mt-4" },
  { src: "/wedding4.JPG", caption: "สัญญาริมน้ำ", rotate: 4, offset: "mt-10 md:mt-20" },
]

export function GallerySection() {
  const [isVisible, setIsVisible] = useState(false)
  const [active, setActive] = useState<string | null>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const lenis = useLenis()

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { setIsVisible(entry.isIntersecting) },
      { threshold: 0.12 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const open = (src: string) => {
    setActive(src)
    dialogRef.current?.showModal()
    lenis?.stop()
  }

  return (
    <section id="gallery" ref={sectionRef} className="py-24 md:py-36 overflow-hidden bg-gradient-to-b from-background via-secondary/20 to-background">
      <div className="container mx-auto px-4">

        {/* Section header */}
        <div className={`text-center mb-16 md:mb-20 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-16 bg-primary/30" />
            <p className="text-muted-foreground text-[10px] tracking-[0.5em]">OUR MOMENTS</p>
            <div className="h-px w-16 bg-primary/30" />
          </div>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground font-light">
            ช่วงเวลาของเรา
          </h2>
        </div>

        {/* Polaroid wall */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-5 md:gap-x-8 gap-y-6 max-w-6xl mx-auto items-start">
          {photos.map((p, i) => (
            <button
              key={p.src}
              type="button"
              onClick={() => open(p.src)}
              aria-label={`ดูรูป ${p.caption}`}
              className={`group relative ${p.offset} cursor-zoom-in`}
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? `translateY(0) rotate(${p.rotate}deg)` : `translateY(48px) rotate(0deg)`,
                transition: `opacity 0.9s ease ${200 + i * 150}ms, transform 1.1s cubic-bezier(0.16,1,0.3,1) ${200 + i * 150}ms`,
              }}
            >
              {/* Washi tape */}
              <span
                className="absolute -top-3 left-1/2 z-10 h-6 w-16 -translate-x-1/2 bg-primary/20 backdrop-blur-[1px]"
                style={{ transform: `translateX(-50%) rotate(${-p.rotate * 1.5}deg)` }}
              />
              <div className="bg-card p-2.5 pb-12 md:p-3 md:pb-14 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.25)] transition-transform duration-500 group-hover:-translate-y-2 group-hover:scale-[1.03]">
                <div className="relative aspect-[2/3] overflow-hidden">
                  <Image
                    src={p.src}
                    alt={p.caption}
                    fill
                    sizes="(min-width: 768px) 25vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <p className="absolute bottom-3 md:bottom-4 inset-x-0 text-center font-serif italic text-sm md:text-base text-foreground/70">
                  {p.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <dialog
        ref={dialogRef}
        onClose={() => { setActive(null); lenis?.start() }}
        onClick={() => dialogRef.current?.close()}
        className="m-auto max-h-[92vh] max-w-[92vw] bg-transparent p-0 backdrop:bg-black/80 backdrop:backdrop-blur-sm"
      >
        {active && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={active} alt="" className="max-h-[92vh] max-w-[92vw] object-contain" />
        )}
        <button
          type="button"
          aria-label="ปิด"
          className="fixed top-4 right-4 rounded-full bg-white/15 p-2 text-white"
        >
          <X className="h-5 w-5" />
        </button>
      </dialog>
    </section>
  )
}
