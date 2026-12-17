"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { MapPin } from "lucide-react"

// String lights as quadratic curves: start, control, end (viewBox 1440x400)
const strands = [
  { p: [[-20, 30], [560, 300], [1460, 70]], n: 18 },
  { p: [[-20, 170], [900, 420], [1460, 150]], n: 16 },
]

const onCurve = ([a, c, b]: number[][], t: number) =>
  [0, 1].map((k) => (1 - t) ** 2 * a[k] + 2 * (1 - t) * t * c[k] + t ** 2 * b[k])

export function HeroSection() {
  const [phase, setPhase] = useState(0)

  useEffect(() => {
    const timers = [1, 2, 3, 4, 5].map((p, i) => setTimeout(() => setPhase(p), 150 + i * 300))
    return () => timers.forEach(clearTimeout)
  }, [])

  const reveal = (p: number, y = 20) => ({
    opacity: phase >= p ? 1 : 0,
    transform: phase >= p ? "translateY(0)" : `translateY(${y}px)`,
    transition: "opacity 1s ease, transform 1.1s cubic-bezier(0.16,1,0.3,1)",
  })

  return (
    <section
      id="home"
      className="relative flex flex-col min-h-[100svh] md:h-[100svh] md:min-h-[640px] overflow-hidden bg-[linear-gradient(180deg,#b9cdee_0%,#d3dff1_18%,#efe3dc_30%,#f7e4cd_42%,#f9ecd9_100%)]"
    >
      {/* String lights */}
      <svg
        className="absolute inset-x-0 top-0 w-full h-[42%] pointer-events-none"
        viewBox="0 0 1440 400"
        preserveAspectRatio="xMidYMin slice"
        style={{ animation: "sway 7s ease-in-out infinite", transformOrigin: "top center" }}
        aria-hidden
      >
        {strands.map((s, si) => (
          <g key={si}>
            <path d={`M${s.p[0]} Q${s.p[1]} ${s.p[2]}`} fill="none" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="1.2" />
            {Array.from({ length: s.n }, (_, i) => {
              const [x, y] = onCurve(s.p, (i + 0.5) / s.n)
              return (
                <g key={i} style={{ animation: `twinkle ${2.4 + (i % 4) * 0.7}s ease-in-out ${(i * 0.37) % 2}s infinite` }}>
                  <circle cx={x} cy={y + 6} r="11" fill="#fff6d8" opacity="0.35" />
                  <circle cx={x} cy={y + 6} r="4.5" fill="#fffbea" />
                </g>
              )
            })}
          </g>
        ))}
      </svg>

      {/* Watercolor scene */}
      <div
        className="relative order-last mt-auto w-full aspect-square md:absolute md:inset-x-0 md:bottom-0 md:aspect-auto md:h-[70%]"
        style={{
          maskImage: "linear-gradient(to bottom, transparent 0%, black 10%)",
          WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 10%)",
          opacity: phase >= 1 ? 1 : 0,
          transform: phase >= 1 ? "scale(1)" : "scale(1.04)",
          transition: "opacity 1.6s ease, transform 2.4s cubic-bezier(0.16,1,0.3,1)",
        }}
      >
        <Image
          src="/hero-scene.jpg"
          alt="ภาพวาดเจ้าบ่าวเจ้าสาวจูงมือกันเดินในทุ่งดอกไม้ พร้อมน้องหมาและน้องแมว"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[50%_20%] md:object-top"
        />
      </div>

      {/* Corner brackets */}
      {[
        "top-5 left-5 border-t border-l",
        "top-5 right-5 border-t border-r",
        "bottom-5 left-5 border-b border-l",
        "bottom-5 right-5 border-b border-r",
      ].map((cls, i) => (
        <span
          key={cls}
          className={`absolute z-10 border-foreground/50 ${cls}`}
          style={{
            width: phase >= 1 ? "clamp(48px, 18vw, 260px)" : "0px",
            height: phase >= 1 ? "clamp(32px, 7vh, 72px)" : "0px",
            transition: `width 1.2s cubic-bezier(0.16,1,0.3,1) ${i * 80}ms, height 1.2s cubic-bezier(0.16,1,0.3,1) ${i * 80}ms`,
          }}
        />
      ))}

      {/* Text */}
      <div className="relative z-10 md:h-full flex flex-col items-center text-center text-foreground px-6 pt-24 md:pt-[7vh]">
        <p className="text-[10px] md:text-xs tracking-[0.2em] md:tracking-[0.35em] text-foreground/60 mb-3 md:mb-4" style={reveal(2, 10)}>
          ขอเรียนเชิญร่วมเป็นเกียรติในงานมงคลสมรส
        </p>
        <p className="font-serif font-light text-2xl md:text-5xl tracking-[0.5em] pl-[0.5em] leading-none" style={reveal(2)}>
          THE
        </p>
        <h1
          className="font-serif font-medium text-[16vw] md:text-[clamp(6rem,11vw,10.5rem)] tracking-[0.06em] pl-[0.06em] leading-[0.95] mt-1"
          style={reveal(3, 30)}
        >
          WEDDING
          <span className="sr-only"> of Kring &amp; Gate — 19 December 2026, Haus Garden</span>
        </h1>

        {/* Mobile: names, then date + venue, all centred */}
        <div className="md:hidden mt-5 flex flex-col items-center">
          <p className="font-serif italic font-light text-[12vw] leading-none" style={reveal(4)}>
            Kring <span className="text-primary text-[8vw] mx-1">&amp;</span> Gate
          </p>
          <div className="flex items-center gap-3 mt-5" style={reveal(5)}>
            <span className="h-px w-8 bg-foreground/30" />
            <p className="font-serif text-lg tracking-wide">
              19<sup className="text-[10px] text-primary ml-px">th</sup> December 2026
            </p>
            <span className="h-px w-8 bg-foreground/30" />
          </div>
          <a href="#details" className="inline-flex items-center gap-1.5 mt-1.5 font-serif text-sm text-foreground/75" style={reveal(5)}>
            <MapPin className="w-3.5 h-3.5 text-primary" />
            Haus Garden
          </a>
        </div>

        {/* Desktop: date left, names right */}
        <div className="hidden md:flex w-full max-w-6xl mt-6 items-start justify-between px-[2vw]">
          <div className="text-left" style={reveal(4)}>
            <p className="font-serif leading-none">
              <span className="text-7xl">19</span>
              <sup className="text-2xl text-primary ml-0.5">th</sup>
            </p>
            <p className="font-serif text-2xl mt-2">December 2026</p>
            <span className="block h-px w-16 bg-foreground/30 my-4" />
            <a href="#details" className="inline-flex items-center gap-1.5 font-serif text-lg text-foreground/80 hover:text-primary transition-colors">
              <MapPin className="w-4 h-4 text-primary" />
              Haus Garden
            </a>
          </div>

          <div className="text-right font-serif italic font-light text-[clamp(4rem,7vw,6.5rem)] leading-[0.95]" style={reveal(5)}>
            <p>Kring</p>
            <p>
              <span className="text-primary text-[0.55em] mr-3">&amp;</span>Gate
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
