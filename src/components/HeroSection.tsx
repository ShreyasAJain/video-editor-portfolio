import React, { useState } from 'react'
import { ArrowDownRight, Download } from 'lucide-react'
import { PROFILE } from '../data/portfolio'
import { ClapperSticker, RippedPaperStrip } from './PaperGraphics'

interface HeroSectionProps {
  onExploreReels: () => void
  clapperArmRef: React.RefObject<SVGGElement | null>
}

const TOOLBAR_ICONS = [
  {
    id: 'select',
    label: 'Select',
    svg: <path d="M5 3l14 9-6 1.5L10 20 5 3z" />,
  },
  {
    id: 'razor',
    label: 'Razor Cut',
    svg: (
      <>
        <circle cx="6" cy="6" r="3" />
        <circle cx="6" cy="18" r="3" />
        <line x1="20" y1="4" x2="8.12" y2="15.88" />
        <line x1="14.47" y1="14.48" x2="20" y2="20" />
        <line x1="8.12" y1="8.12" x2="12" y2="12" />
      </>
    ),
  },
  {
    id: 'timeline',
    label: 'Timeline',
    svg: (
      <>
        <rect x="3" y="5" width="10" height="5" rx="1" />
        <rect x="8" y="14" width="13" height="5" rx="1" />
        <line x1="12" y1="2" x2="12" y2="22" />
      </>
    ),
  },
  {
    id: 'keyframe',
    label: 'Keyframe',
    svg: <polygon points="12 3 21 12 12 21 3 12 12 3" />,
  },
  {
    id: 'type',
    label: 'Type',
    svg: (
      <>
        <polyline points="4 7 4 4 20 4 20 7" />
        <line x1="9" y1="20" x2="15" y2="20" />
        <line x1="12" y1="4" x2="12" y2="20" />
      </>
    ),
  },
  {
    id: 'audio',
    label: 'Audio Wave',
    svg: (
      <>
        <line x1="4" y1="10" x2="4" y2="14" />
        <line x1="8" y1="6" x2="8" y2="18" />
        <line x1="12" y1="3" x2="12" y2="21" />
        <line x1="16" y1="7" x2="16" y2="17" />
        <line x1="20" y1="10" x2="20" y2="14" />
      </>
    ),
  },
  {
    id: 'crop',
    label: 'Crop Frame',
    svg: (
      <>
        <path d="M6 2v14a2 2 0 0 0 2 2h14" />
        <path d="M18 22V8a2 2 0 0 0-2-2H2" />
      </>
    ),
  },
  {
    id: 'grade',
    label: 'Color Grade',
    svg: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" stroke="none" />
      </>
    ),
  },
]

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreReels,
  clapperArmRef,
}) => {
  const [activeTool, setActiveTool] = useState('select')
  const [razorFlashKey, setRazorFlashKey] = useState(0)

  const handleToolClick = (id: string) => {
    setActiveTool(id)
    if (id === 'razor') {
      setRazorFlashKey((k) => k + 1)
    }
  }

  return (
    <section
      id="cover"
      className="film-grain relative min-h-[100svh] flex flex-col justify-between overflow-x-clip bg-[radial-gradient(circle_at_60%_42%,#1b1b1b_0%,#101010_58%,#090909_100%)] pt-20 pb-20 sm:pb-24 px-5 sm:px-8"
    >
      {/* Razor-cut interactive shutter flash */}
      {razorFlashKey > 0 && (
        <div
          key={razorFlashKey}
          className="razor-line-active pointer-events-none fixed inset-x-0 top-1/2 -translate-y-1/2 h-[2px] bg-white shadow-[0_0_24px_rgba(255,255,255,0.95)] z-50 origin-center"
          aria-hidden="true"
        />
      )}

      {/* Main composition container */}
      <div className="relative flex-1 flex items-center justify-center max-w-[1400px] w-full mx-auto py-8 sm:py-12">
        {/* Floating angled NLE Editor Toolbar (desktop & large tablet) */}
        <div
          className="hero-toolbar hidden lg:flex flex-col gap-2 w-[112px] h-[420px] absolute left-[-8px] xl:left-4 top-1/2 -translate-y-[44%] rotate-[12deg] origin-center rounded-[10px] border border-white/15 bg-[linear-gradient(180deg,rgba(46,46,46,0.94)_0%,rgba(26,26,26,0.88)_64%,rgba(14,14,14,0.38)_100%)] p-3 shadow-[18px_24px_55px_rgba(0,0,0,0.72)] z-20"
          role="toolbar"
          aria-label="Interactive editor toolbar"
        >
          <div className="flex items-center justify-between px-1 pb-2 border-b border-white/12 opacity-70">
            <div className="flex gap-1">
              <span className="w-1 h-1 rounded-full bg-white/60" />
              <span className="w-1 h-1 rounded-full bg-white/60" />
              <span className="w-1 h-1 rounded-full bg-white/60" />
            </div>
            <span className="text-[8px] tracking-[0.16em] uppercase">Edit</span>
          </div>
          <div className="grid grid-cols-2 gap-1.5 pt-1">
            {TOOLBAR_ICONS.map((tool) => {
              const isSelected = activeTool === tool.id
              return (
                <button
                  key={tool.id}
                  type="button"
                  title={tool.id === 'razor' ? 'Try Razor Cut' : tool.label}
                  aria-label={tool.label}
                  aria-pressed={isSelected}
                  onClick={() => handleToolClick(tool.id)}
                  className={`btn-tactile h-9 rounded-[5px] flex items-center justify-center cursor-pointer ${
                    isSelected
                      ? 'border border-white/65 bg-white/12 text-white'
                      : 'border border-transparent text-white/68 hover:text-white hover:bg-white/8'
                  }`}
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="w-[19px] h-[19px]"
                    stroke="currentColor"
                    fill="none"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {tool.svg}
                  </svg>
                </button>
              )
            })}
          </div>
          <div className="mt-auto pb-4 flex flex-col items-center gap-2">
            <div className="w-7 h-7 border-2 border-white/85 bg-white shadow-[10px_10px_0_#141414,10px_10px_0_2px_rgba(255,255,255,0.52)]" />
            <span className="text-[8px] font-tc uppercase tracking-[0.1em] text-white/45 mt-2">
              {activeTool}
            </span>
          </div>
        </div>

        {/* Tape accent linking toolbar to wordmark */}
        <div
          className="scotch-tape hidden lg:block w-[108px] h-[32px] left-[90px] xl:left-[106px] top-[14%] -rotate-[16deg] z-30"
          aria-hidden="true"
        />

        {/* Center Hero Wordmark Composition */}
        <div className="relative z-10 flex flex-col items-center lg:ml-24 xl:ml-10 w-full max-w-[920px]">
          <div className="relative w-full flex flex-col items-center">
            {/* Handwritten script accent */}
            <div className="hero-script font-script self-start sm:ml-[6%] -mb-2 sm:-mb-5 md:-mb-7 text-[clamp(1.75rem,4vw,2.75rem)] text-white -rotate-[2deg] drop-shadow-[0_6px_18px_rgba(0,0,0,0.65)] z-30">
              Video Editor
            </div>

            {/* Giant ultra-condensed PORTFOLIO */}
            <div className="relative w-full flex justify-center items-center select-none">
              <h1 className="hero-wordmark font-poster text-white leading-[0.82] tracking-[0.02em] text-[clamp(7.2rem,24vw,27rem)] scale-y-[0.96] text-center">
                PORTFOLIO
              </h1>

              {/* Ripped monochrome paper band slashing across FOLIO */}
              <div
                className="hero-rip-band absolute right-[4%] sm:right-[7%] md:right-[8%] top-[28%] sm:top-[25%] w-[58%] sm:w-[52%] aspect-[520/178] -rotate-[5.5deg] drop-shadow-[0_18px_32px_rgba(0,0,0,0.68)] z-20 pointer-events-none"
                aria-hidden="true"
              >
                <RippedPaperStrip />
                <div className="absolute inset-0 flex items-center justify-center font-poster text-[#0e0e0e] leading-[0.8] tracking-[0.05em] text-[clamp(3.1rem,10.5vw,12rem)] scale-x-[1.08] -translate-y-[2%]">
                  FOLIO
                </div>
              </div>

              {/* Translucent tape bottom-right of ripped paper */}
              <div
                className="scotch-tape hidden sm:block w-[96px] h-[28px] right-[0%] md:right-[-2%] bottom-[8%] rotate-[28deg] z-30"
                aria-hidden="true"
              />
            </div>

            {/* Circular film-clapper sticker overlapping top-right */}
            <div className="hero-sticker absolute -top-2 sm:-top-6 right-0 sm:-right-2 lg:-right-6 xl:-right-16 w-[92px] h-[92px] sm:w-[132px] sm:h-[132px] lg:w-[158px] lg:h-[158px] rotate-[9deg] drop-shadow-[0_16px_34px_rgba(0,0,0,0.66)] z-30">
              <ClapperSticker armRef={clapperArmRef} />
            </div>
          </div>

          {/* Bottom pill + year + crisp actions */}
          <div className="hero-meta mt-8 sm:mt-10 w-full flex flex-col sm:flex-row items-center justify-between gap-5 z-20">
            <div className="flex flex-col sm:flex-row items-center gap-3.5">
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-white/22 bg-white/[0.04] text-[11px] sm:text-[12px] tracking-[0.16em] uppercase font-semibold text-[#e0e0e0]">
                <span className="w-2 h-2 rounded-full bg-white rec-dot" />
                <span>Resume &amp; Reel Showcase · {PROFILE.handle}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={onExploreReels}
                  className="btn-tactile inline-flex items-center gap-1.5 rounded-full bg-[#eceae7] text-[#111111] hover:bg-white px-4 py-2 text-[11px] font-extrabold tracking-[0.12em] uppercase cursor-pointer"
                >
                  <span>Watch Reels</span>
                  <ArrowDownRight className="w-3.5 h-3.5" />
                </button>
                <a
                  href={PROFILE.downloads.atsResume}
                  download="Shreyas_A_Jain_Video_Editor_ATS_Resume.pdf"
                  className="btn-tactile inline-flex items-center gap-1.5 rounded-full border border-white/25 text-[#f6f5f2] hover:bg-white/10 px-4 py-2 text-[11px] font-semibold tracking-[0.12em] uppercase"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>ATS PDF</span>
                </a>
              </div>
            </div>

            <div className="font-light text-[2.4rem] sm:text-[3.4rem] leading-none tracking-[0.02em] text-white/92 select-none">
              {PROFILE.year}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
