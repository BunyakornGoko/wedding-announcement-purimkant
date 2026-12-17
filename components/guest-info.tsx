"use client"

import { useEffect, useState, useRef } from "react"
import { Shirt, Camera, Gift, Car } from "lucide-react"

export function GuestInfo() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { setIsVisible(entry.isIntersecting) },
      { threshold: 0.15 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const dressColors = [
    { name: "Caramel", hex: "#9A6418" },
    { name: "Champagne", hex: "#DDA868" },
    { name: "Peach Blossom", hex: "#FFAA7A" },
    { name: "Blush Pink", hex: "#F9C6D8" },
    { name: "Sage Green", hex: "#A8C7AC" },
    { name: "Powder Blue", hex: "#B7E0EE" },
  ]

  const infoItems = [
    {
      icon: Camera,
      title: "แฮชแท็ก",
      titleEn: "HASHTAG",
      description: "#gatekringweddingday",
    },
    {
      icon: Gift,
      title: "ของขวัญ",
      titleEn: "GIFT",
      description: "การมาร่วมงานของท่านคือของขวัญที่ดีที่สุดสำหรับเรา",
    },
    {
      icon: Car,
      title: "ที่จอดรถ",
      titleEn: "PARKING",
      description: "มีที่จอดรถภายในสถานที่จัดงาน",
    },
  ]

  return (
    <section id="info" ref={sectionRef} className="py-24 md:py-36">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className={`text-center mb-20 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-16 bg-primary/30" />
            <p className="text-muted-foreground text-[10px] tracking-[0.5em]">GUEST INFORMATION</p>
            <div className="h-px w-16 bg-primary/30" />
          </div>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground font-light">
            ข้อมูลสำหรับแขก
          </h2>
        </div>

        {/* Dress code */}
        <div
          className={`max-w-5xl mx-auto mb-6 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          style={{ transitionDelay: "150ms" }}
        >
          <div className="relative bg-card border border-border px-6 py-10 md:px-12 md:py-12 text-center">
            <span className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-primary/40" />
            <span className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-primary/40" />
            <span className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-primary/40" />
            <span className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-primary/40" />

            <div className="w-14 h-14 rounded-full bg-primary/8 border border-primary/15 flex items-center justify-center mx-auto mb-5">
              <Shirt className="w-6 h-6 text-primary" />
            </div>
            <p className="text-muted-foreground/60 text-[9px] tracking-[0.4em] mb-2">DRESS CODE</p>
            <h3 className="font-serif text-2xl md:text-3xl text-foreground mb-10">การแต่งกาย</h3>

            <div className="grid grid-cols-3 md:grid-cols-6 gap-x-4 gap-y-8 max-w-3xl mx-auto">
              {dressColors.map((c, i) => (
                <div
                  key={c.name}
                  className="group/swatch flex flex-col items-center"
                  style={{
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? "scale(1)" : "scale(0.6)",
                    transition: `opacity 0.6s ease ${400 + i * 90}ms, transform 0.7s cubic-bezier(0.34,1.56,0.64,1) ${400 + i * 90}ms`,
                  }}
                >
                  <div className="relative mb-3">
                    <span className="absolute -inset-1.5 rounded-full border border-dashed border-primary/20" />
                    <div
                      className="w-14 h-14 md:w-16 md:h-16 rounded-full shadow-[inset_0_-4px_8px_rgba(0,0,0,0.08),0_6px_14px_-6px_rgba(0,0,0,0.25)] transition-transform duration-300 group-hover/swatch:-translate-y-1 group-hover/swatch:scale-105"
                      style={{ backgroundColor: c.hex }}
                    />
                  </div>
                  <p className="font-serif text-xs md:text-sm tracking-[0.15em] uppercase text-foreground/75 leading-tight">{c.name}</p>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-center gap-3 mt-10">
              <div className="h-px w-8 bg-primary/30" />
              <div className="h-1 w-1 rounded-full bg-primary/40" />
              <div className="h-px w-8 bg-primary/30" />
            </div>
            <p className="font-serif italic text-sm md:text-base text-foreground/60 mt-4">or any other colors you feel comfortable wearing.</p>
            <p className="text-muted-foreground text-sm mt-1">หรือสีอื่นๆ ที่คุณสะดวกและมั่นใจ</p>
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {infoItems.map((item, index) => (
            <div
              key={index}
              className={`group transition-all duration-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: `${index * 100 + 200}ms` }}
            >
              <div className="relative bg-card border border-border p-8 h-full text-center hover:border-primary/40 transition-colors duration-300">
                {/* Corner accents on hover */}
                <span className="absolute top-0 left-0 w-0 h-0 border-t-2 border-l-2 border-primary/60 transition-all duration-300 group-hover:w-5 group-hover:h-5" />
                <span className="absolute top-0 right-0 w-0 h-0 border-t-2 border-r-2 border-primary/60 transition-all duration-300 group-hover:w-5 group-hover:h-5" />
                <span className="absolute bottom-0 left-0 w-0 h-0 border-b-2 border-l-2 border-primary/60 transition-all duration-300 group-hover:w-5 group-hover:h-5" />
                <span className="absolute bottom-0 right-0 w-0 h-0 border-b-2 border-r-2 border-primary/60 transition-all duration-300 group-hover:w-5 group-hover:h-5" />

                <div className="w-14 h-14 rounded-full bg-primary/8 border border-primary/15 flex items-center justify-center mx-auto mb-5 group-hover:bg-primary/15 transition-colors duration-300">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>

                <p className="text-muted-foreground/60 text-[9px] tracking-[0.4em] mb-2">{item.titleEn}</p>
                <h3 className="font-serif text-xl text-foreground mb-3">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
