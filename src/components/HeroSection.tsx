import React from 'react'
import { ArrowDownRight, Download } from 'lucide-react'
import { PROFILE } from '../data/portfolio'
import { ClapperSticker, RippedPaperStrip } from './PaperGraphics'
import { EDITOR_TOOLS, type EditorTool } from './EditorWorkspace'

interface HeroSectionProps {
  onExploreReels: () => void
  clapperArmRef: React.RefObject<SVGGElement | null>
  activeTool: EditorTool
  onSelectTool: (tool: EditorTool) => void
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreReels,
  clapperArmRef,
  activeTool,
  onSelectTool,
}) => {
  return (
    <section
      id="cover"
      className="film-grain relative min-h-[100svh] flex flex-col justify-between overflow-x-clip bg-[linear-gradient(180deg,transparent_62%,#111111_100%),radial-gradient(circle_at_60%_42%,#1b1b1b_0%,#101010_58%,#090909_100%)] pt-20 pb-20 sm:pb-24 px-5 sm:px-8"
    >
      {/* Main composition container */}
      <div className="relative flex-1 flex items-center justify-center max-w-[1400px] w-full mx-auto py-8 sm:py-12">
        {/* Floating angled NLE Editor Toolbar (desktop & large tablet) */}
        <div
          className="hero-toolbar hidden lg:flex flex-col gap-2 w-[112px] h-[420px] absolute left-[-8px] xl:left-4 top-1/2 -translate-y-[44%] rotate-[12deg] origin-center rounded-[10px] border border-white/15 bg-[linear-gradient(180deg,rgba(46,46,46,0.94)_0%,rgba(26,26,26,0.88)_64%,rgba(14,14,14,0.38)_100%)] p-3 shadow-[18px_24px_55px_rgba(0,0,0,0.72)] z-20"
          role="toolbar"
          aria-label="Interactive editor toolbar"
          data-editor-ui="true"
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
            {EDITOR_TOOLS.map((tool) => {
              const isSelected = activeTool === tool.id
              return (
                <button
                  key={tool.id}
                  type="button"
                  title={`${tool.label} — ${tool.hint}`}
                  aria-label={tool.label}
                  aria-pressed={isSelected}
                  onClick={(e) => {
                    e.stopPropagation()
                    onSelectTool(tool.id)
                  }}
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
        <div className="relative z-10 flex flex-col items-center lg:ml-24 xl:ml-10 w-full max-w-[920px] px-2 sm:px-0">
          {/* Tight wordmark lockup so Editor, FOLIO strip & Clapper stay anchored to PORTFOLIO at every screen width */}
          <div className="relative inline-flex flex-col items-center max-w-full">
            {/* Handwritten script accent anchored over PO */}
            <div className="hero-script font-script self-start ml-[2%] -mb-2 sm:-mb-5 md:-mb-7 text-[clamp(1.6rem,4.5vw,2.75rem)] text-white -rotate-[2deg] drop-shadow-[0_6px_18px_rgba(0,0,0,0.65)] z-30">
              Editor
            </div>

            {/* Giant ultra-condensed PORTFOLIO */}
            <div className="relative inline-flex justify-center items-center select-none">
              <h1 className="hero-wordmark font-poster text-white leading-[0.82] tracking-[0.02em] text-[clamp(8.2rem,31vw,27rem)] scale-y-[0.96] text-center">
                PORTFOLIO
              </h1>

              {/* Ripped monochrome paper band slashing strictly across FOLIO */}
              <div
                className="hero-rip-band absolute -right-[3%] sm:-right-[3%] top-[28%] sm:top-[25%] w-[58%] sm:w-[56%] aspect-[520/178] -rotate-[5.5deg] drop-shadow-[0_18px_32px_rgba(0,0,0,0.68)] z-20 pointer-events-none"
                aria-hidden="true"
              >
                <RippedPaperStrip />
                <div className="absolute inset-0 flex items-center justify-center font-poster text-[#0e0e0e] leading-[0.8] tracking-[0.05em] text-[clamp(3.6rem,13vw,12rem)] scale-x-[1.06] -translate-y-[2%]">
                  FOLIO
                </div>
              </div>

              {/* Translucent tape bottom-right of ripped paper */}
              <div
                className="scotch-tape hidden sm:block w-[96px] h-[28px] -right-[6%] md:-right-[8%] bottom-[8%] rotate-[28deg] z-30"
                aria-hidden="true"
              />

              {/* Circular film-clapper sticker anchored neatly on top-right corner of PORTFOLIO */}
              <div className="hero-sticker absolute -top-[20%] -right-[7%] sm:-top-[16%] sm:-right-[9%] lg:-right-[12%] w-[58px] h-[58px] sm:w-[126px] sm:h-[126px] lg:w-[156px] lg:h-[156px] rotate-[9deg] drop-shadow-[0_16px_34px_rgba(0,0,0,0.66)] z-30">
                <ClapperSticker armRef={clapperArmRef} />
              </div>
            </div>
          </div>

          {/* Bottom pill + year + crisp actions */}
          <div className="hero-meta mt-8 sm:mt-10 w-full flex flex-col sm:flex-row items-center justify-between gap-5 z-20">
            <div className="flex flex-col sm:flex-row items-center gap-3.5">
              <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-full border border-white/22 bg-white/[0.04] text-[10px] sm:text-[12px] tracking-[0.12em] sm:tracking-[0.16em] uppercase font-semibold text-[#e0e0e0] whitespace-nowrap">
                <span className="w-2 h-2 rounded-full bg-white rec-dot" />
                <span>Video &amp; Photo Editing · {PROFILE.handle}</span>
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
                  download="Shreyas_A_Jain_Resume.pdf"
                  className="btn-tactile inline-flex items-center gap-1.5 rounded-full border border-white/25 text-[#f6f5f2] hover:bg-white/10 px-4 py-2 text-[11px] font-semibold tracking-[0.12em] uppercase"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Resume</span>
                </a>
              </div>
            </div>

            <div className="font-light text-[2.4rem] sm:text-[3.4rem] leading-none tracking-[0.02em] text-white/92 select-none">
              {PROFILE.year}
            </div>
          </div>

          {/* Mobile & tablet compact interactive editor toolbar (all 8 tools usable on phones) */}
          <div
            className="flex lg:hidden mt-6 items-center justify-center gap-1 rounded-full border border-white/16 bg-white/[0.05] backdrop-blur-md px-2 py-1.5 max-w-full shadow-[0_12px_28px_rgba(0,0,0,0.5)] z-20"
            role="toolbar"
            aria-label="Mobile editor toolbar"
            data-editor-ui="true"
          >
            {EDITOR_TOOLS.map((tool) => {
              const isSelected = activeTool === tool.id
              return (
                <button
                  key={tool.id}
                  type="button"
                  title={tool.label}
                  aria-label={tool.label}
                  aria-pressed={isSelected}
                  onClick={(e) => {
                    e.stopPropagation()
                    onSelectTool(tool.id)
                  }}
                  className={`btn-tactile w-8 h-8 rounded-full flex items-center justify-center shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#eceae7] text-[#111111]'
                      : 'text-white/75 hover:text-white active:bg-white/15'
                  }`}
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="w-4 h-4"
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
        </div>
      </div>
    </section>
  )
}
