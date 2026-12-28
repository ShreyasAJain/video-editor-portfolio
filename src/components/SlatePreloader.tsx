import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

interface SlatePreloaderProps {
  onComplete: () => void
}

export const SlatePreloader: React.FC<SlatePreloaderProps> = ({ onComplete }) => {
  const overlayRef = useRef<HTMLDivElement>(null)
  const topBladeRef = useRef<HTMLDivElement>(null)
  const botBladeRef = useRef<HTMLDivElement>(null)
  const slateRef = useRef<HTMLDivElement>(null)
  const armRef = useRef<SVGGElement>(null)
  const [frameText, setFrameText] = useState('00:00:00:01')
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      setHidden(true)
      onComplete()
      return
    }

    const ctx = gsap.context(() => {
      if (armRef.current) {
        gsap.set(armRef.current, { rotation: -18, svgOrigin: '6 34' })
      }
      const counter = { f: 1 }
      const tl = gsap.timeline({
        onComplete: () => {
          setHidden(true)
          onComplete()
        },
      })

      tl.to(counter, {
        f: 24,
        duration: 0.42,
        ease: 'power2.inOut',
        onUpdate: () => {
          const v = Math.round(counter.f)
          setFrameText(`00:00:00:${String(v).padStart(2, '0')}`)
        },
      })
        .to(
          armRef.current,
          {
            rotation: 0,
            svgOrigin: '6 34',
            duration: 0.16,
            ease: 'power4.in',
          },
          0.36
        )
        .to(
          slateRef.current,
          {
            scale: 0.94,
            opacity: 0,
            duration: 0.22,
            ease: 'power2.in',
          },
          0.56
        )
        .to(
          topBladeRef.current,
          {
            yPercent: -102,
            duration: 0.52,
            ease: 'expo.inOut',
          },
          0.62
        )
        .to(
          botBladeRef.current,
          {
            yPercent: 102,
            duration: 0.52,
            ease: 'expo.inOut',
          },
          0.62
        )
    }, overlayRef)

    return () => ctx.revert()
  }, [onComplete])

  if (hidden) return null

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[100] pointer-events-none select-none overflow-hidden"
      aria-hidden="true"
    >
      {/* Top & bottom cinema shutter blades */}
      <div
        ref={topBladeRef}
        className="absolute inset-x-0 top-0 h-1/2 bg-[#0b0b0b] border-b border-white/10"
      />
      <div
        ref={botBladeRef}
        className="absolute inset-x-0 bottom-0 h-1/2 bg-[#0b0b0b] border-t border-white/10"
      />

      {/* Centered mini film slate */}
      <div
        ref={slateRef}
        className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-[#eceae7]"
      >
        <svg viewBox="0 0 100 94" className="w-20 h-20" aria-hidden="true">
          <rect x="6" y="34" width="88" height="54" rx="5" fill="#eceae7" />
          <g ref={armRef}>
            <rect x="6" y="14" width="88" height="20" rx="3" fill="#eceae7" />
            <polygon points="18,14 32,14 22,34 8,34" fill="#0b0b0b" />
            <polygon points="44,14 58,14 48,34 34,34" fill="#0b0b0b" />
            <polygon points="70,14 84,14 74,34 60,34" fill="#0b0b0b" />
          </g>
          <polygon points="42,49 42,73 64,61" fill="#0b0b0b" />
        </svg>
        <div className="flex items-center gap-3 text-[11px] tracking-[0.22em] uppercase text-[#d4d4d4]">
          <span>SHREYAS A JAIN</span>
          <span className="text-white/30">/</span>
          <span className="font-tc text-[#eceae7]">{frameText}</span>
        </div>
      </div>
    </div>
  )
}
