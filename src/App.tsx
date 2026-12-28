import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import Lenis from 'lenis'
import { REELS, TIMELINE_MARKERS, type ReelItem } from './data/portfolio'
import { SlatePreloader } from './components/SlatePreloader'
import { TopChrome } from './components/TopChrome'
import { TimelineScrubber } from './components/TimelineScrubber'
import { HeroSection } from './components/HeroSection'
import { AboutSection } from './components/AboutSection'
import { CraftSection } from './components/CraftSection'
import { ReelsShowcase } from './components/ReelsShowcase'
import { ContactFooter } from './components/ContactFooter'
import { ReelModal } from './components/ReelModal'

gsap.registerPlugin(ScrollTrigger, useGSAP)

/** Convert 0–1 scroll progress into authentic 24fps timecode over a 60s reel timeline */
function formatTimecode(progress: number): string {
  const totalFrames = Math.round(Math.max(0, Math.min(1, progress)) * 60 * 24)
  const ff = totalFrames % 24
  const totalSeconds = Math.floor(totalFrames / 24)
  const ss = totalSeconds % 60
  const mm = Math.floor(totalSeconds / 60)
  return `00:${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}:${String(ff).padStart(2, '0')}`
}

export default function App() {
  const rootRef = useRef<HTMLDivElement>(null)
  const lenisRef = useRef<Lenis | null>(null)
  const clapperArmRef = useRef<SVGGElement | null>(null)

  const [preloaderDone, setPreloaderDone] = useState(false)
  const [activeSection, setActiveSection] = useState<string>('cover')
  const [progress, setProgress] = useState(0)
  const [timecode, setTimecode] = useState('00:00:00:00')
  const [selectedReel, setSelectedReel] = useState<ReelItem | null>(null)

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true)
  }, [])

  // Wire Lenis smooth scroll cleanly to GSAP ticker + ScrollTrigger
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const updateProgress = (rawProgress: number) => {
      const clamped = Math.max(0, Math.min(1, rawProgress))
      setProgress(clamped)
      setTimecode(formatTimecode(clamped))
    }

    if (reduced) {
      const onScroll = () => {
        const max = document.documentElement.scrollHeight - window.innerHeight
        updateProgress(max > 0 ? window.scrollY / max : 0)
      }
      window.addEventListener('scroll', onScroll, { passive: true })
      onScroll()
      return () => window.removeEventListener('scroll', onScroll)
    }

    const lenis = new Lenis({
      duration: 1.08,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
    })
    lenisRef.current = lenis

    const onLenisScroll = () => {
      ScrollTrigger.update()
      const max = document.documentElement.scrollHeight - window.innerHeight
      updateProgress(max > 0 ? lenis.scroll / max : 0)
    }

    lenis.on('scroll', onLenisScroll)

    const raf = (time: number) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(raf)
      lenis.off('scroll', onLenisScroll)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  // Pause smooth scrolling when Cinema Monitor Modal is open
  useEffect(() => {
    if (selectedReel) {
      lenisRef.current?.stop()
    } else {
      lenisRef.current?.start()
    }
  }, [selectedReel])

  // Refresh ScrollTrigger once images and fonts settle
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh()
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(refresh)
    }
    window.addEventListener('load', refresh)
    return () => window.removeEventListener('load', refresh)
  }, [])

  // Navigation & Timeline Scrubbing handlers
  const scrollToSection = useCallback((id: string) => {
    const target = document.getElementById(id)
    if (!target) return
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: id === 'cover' ? 0 : -44, duration: 1.05 })
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  const handleScrub = useCallback((fraction: number) => {
    const max = document.documentElement.scrollHeight - window.innerHeight
    const targetY = Math.max(0, Math.min(max, fraction * max))
    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetY, { immediate: true })
    } else {
      window.scrollTo({ top: targetY, behavior: 'auto' })
    }
  }, [])

  // Reel modal navigation
  const handlePrevReel = useCallback(() => {
    setSelectedReel((curr) => {
      if (!curr) return null
      const idx = REELS.findIndex((r) => r.id === curr.id)
      return REELS[(idx - 1 + REELS.length) % REELS.length]
    })
  }, [])

  const handleNextReel = useCallback(() => {
    setSelectedReel((curr) => {
      if (!curr) return null
      const idx = REELS.findIndex((r) => r.id === curr.id)
      return REELS[(idx + 1) % REELS.length]
    })
  }, [])

  // Hero orchestrated entrance (triggers once after preloader wipes open)
  useGSAP(
    () => {
      if (clapperArmRef.current) {
        gsap.set(clapperArmRef.current, { rotation: -14, svgOrigin: '6 34' })
      }
      if (!preloaderDone) return
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return

      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
      tl.fromTo(
        '.hero-wordmark',
        { y: 42, opacity: 0.1 },
        { y: 0, opacity: 1, duration: 0.88 }
      )
        .fromTo(
          '.hero-rip-band',
          { x: -34, rotation: -11, scale: 0.94, opacity: 0 },
          { x: 0, rotation: -5.5, scale: 1, opacity: 1, duration: 0.72, ease: 'back.out(1.4)' },
          0.16
        )
        .fromTo(
          '.hero-script',
          { y: 18, opacity: 0, rotation: -6 },
          { y: 0, opacity: 1, rotation: -2, duration: 0.62 },
          0.2
        )
        .fromTo(
          '.hero-sticker',
          { scale: 0.6, rotation: -22, opacity: 0 },
          { scale: 1, rotation: 9, opacity: 1, duration: 0.72, ease: 'back.out(1.6)' },
          0.24
        )
        .fromTo(
          '.hero-toolbar',
          { x: -46, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.76 },
          0.18
        )
        .fromTo(
          '.hero-meta',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65 },
          0.3
        )

      if (clapperArmRef.current) {
        gsap.fromTo(
          clapperArmRef.current,
          { rotation: -30, svgOrigin: '6 34' },
          {
            rotation: -14,
            svgOrigin: '6 34',
            duration: 0.46,
            delay: 0.56,
            ease: 'bounce.out',
          }
        )
      }
    },
    { scope: rootRef, dependencies: [preloaderDone] }
  )

  // Scroll-driven unique cinema choreography & active clip detection
  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      // Active section tracker (works even in reduced motion mode)
      TIMELINE_MARKERS.forEach((marker) => {
        const el = document.getElementById(marker.id)
        if (!el) return
        ScrollTrigger.create({
          trigger: el,
          start: 'top 48%',
          end: 'bottom 48%',
          onEnter: () => setActiveSection(marker.id),
          onEnterBack: () => setActiveSection(marker.id),
        })
      })

      if (reduced) return

      // 1. Hero torn-paper shear parallax & rotating clapper badge
      gsap.to('.hero-rip-band', {
        xPercent: 10,
        rotation: -1.5,
        ease: 'none',
        scrollTrigger: {
          trigger: '#cover',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
      gsap.to('.hero-wordmark', {
        yPercent: -10,
        ease: 'none',
        scrollTrigger: {
          trigger: '#cover',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
      gsap.to('.hero-sticker', {
        rotation: 86,
        yPercent: -24,
        ease: 'none',
        scrollTrigger: {
          trigger: '#cover',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
      gsap.to('.hero-toolbar', {
        yPercent: 16,
        rotation: 6,
        ease: 'none',
        scrollTrigger: {
          trigger: '#cover',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })

      // 2. Clean once-only editorial reveals (never replay on scroll up)
      gsap.utils.toArray<HTMLElement>('.reveal-up').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          }
        )
      })

      // 3. Hand-drawn sketchy crowns draw themselves with stroke-dashoffset
      gsap.utils.toArray<HTMLElement>('.crown-draw-wrap').forEach((wrap) => {
        const paths = wrap.querySelectorAll<SVGPathElement>('.crown-stroke')
        paths.forEach((p) => {
          const len = p.getTotalLength()
          gsap.set(p, { strokeDasharray: len, strokeDashoffset: len })
        })
        gsap.to(paths, {
          strokeDashoffset: 0,
          duration: 1.05,
          stagger: 0.14,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: wrap,
            start: 'top 86%',
            once: true,
          },
        })
      })

      // 4. Curved "I am An Editor" textPath slides gently along the portrait arch
      const textPathEl = rootRef.current?.querySelector('.arch-textpath')
      if (textPathEl) {
        gsap.fromTo(
          textPathEl,
          { attr: { startOffset: '0%' } },
          {
            attr: { startOffset: '18%' },
            ease: 'none',
            scrollTrigger: {
              trigger: '#about',
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        )
      }

      // 5. Portrait cutout optical depth lift inside arch
      gsap.fromTo(
        '.portrait-cutout',
        { yPercent: 6 },
        {
          yPercent: -3,
          ease: 'none',
          scrollTrigger: {
            trigger: '#about',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      )

      // 6. Craft workflow step subtle stagger
      gsap.fromTo(
        '.workflow-step',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.craft-slab',
            start: 'top 72%',
            once: true,
          },
        }
      )

      // 7. Desktop multi-plane film-stand parallax for taped reel frames
      const mm = gsap.matchMedia()
      mm.add('(min-width: 1024px)', () => {
        gsap.utils.toArray<HTMLElement>('.parallax-reel-a').forEach((el) => {
          gsap.fromTo(
            el,
            { y: 26 },
            {
              y: -26,
              ease: 'none',
              scrollTrigger: {
                trigger: el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          )
        })
        gsap.utils.toArray<HTMLElement>('.parallax-reel-b').forEach((el) => {
          gsap.fromTo(
            el,
            { y: 16 },
            {
              y: -18,
              ease: 'none',
              scrollTrigger: {
                trigger: el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          )
        })
        gsap.utils.toArray<HTMLElement>('.parallax-reel-c').forEach((el) => {
          gsap.fromTo(
            el,
            { y: -18 },
            {
              y: 28,
              ease: 'none',
              scrollTrigger: {
                trigger: el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          )
        })

        // Subtle counter-float on the @cam.dotexe phone mockup
        gsap.fromTo(
          '.phone-float',
          { y: 24 },
          {
            y: -22,
            ease: 'none',
            scrollTrigger: {
              trigger: '#cuts',
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        )
      })

      // 8. Footer ripped paper strip horizontal snap-shear
      gsap.fromTo(
        '.footer-rip-band',
        { xPercent: -6, rotation: -4.2 },
        {
          xPercent: 0,
          rotation: -2.2,
          ease: 'none',
          scrollTrigger: {
            trigger: '#contact',
            start: 'top 90%',
            end: 'top 30%',
            scrub: true,
          },
        }
      )

      return () => mm.revert()
    },
    { scope: rootRef }
  )

  return (
    <div ref={rootRef} className="min-h-screen bg-[#090909] text-white">
      <SlatePreloader onComplete={handlePreloaderComplete} />

      <TopChrome
        activeSection={activeSection}
        timecode={timecode}
        onNavigate={scrollToSection}
      />

      <main>
        <HeroSection
          onExploreReels={() => scrollToSection('reels')}
          clapperArmRef={clapperArmRef}
        />
        <AboutSection />
        <CraftSection />
        <ReelsShowcase onSelectReel={setSelectedReel} />
      </main>

      <ContactFooter />

      <TimelineScrubber
        progress={progress}
        activeSection={activeSection}
        timecode={timecode}
        onScrub={handleScrub}
        onJump={scrollToSection}
      />

      <ReelModal
        reel={selectedReel}
        onClose={() => setSelectedReel(null)}
        onPrev={handlePrevReel}
        onNext={handleNextReel}
      />
    </div>
  )
}
