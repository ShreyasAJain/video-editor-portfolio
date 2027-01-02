import React, { useCallback, useRef, useState } from 'react'
import { TIMELINE_MARKERS } from '../data/portfolio'
import type { TimelineBookmark } from './EditorWorkspace'

interface TimelineScrubberProps {
  progress: number
  activeSection: string
  timecode: string
  onScrub: (fraction: number) => void
  onJump: (id: string) => void
  highlighted?: boolean
  bookmarks?: TimelineBookmark[]
}

/**
 * Interactive miniature NLE timeline bar inspired by DaVinci Resolve.
 * Lets visitors drag or click anywhere along the sequence to scrub smoothly through the portfolio.
 */
export const TimelineScrubber: React.FC<TimelineScrubberProps> = ({
  progress,
  activeSection,
  timecode,
  onScrub,
  onJump,
  highlighted = false,
  bookmarks = [],
}) => {
  const trackRef = useRef<HTMLDivElement>(null)
  const [dragging, setDragging] = useState(false)

  const calcFraction = useCallback((clientX: number) => {
    const el = trackRef.current
    if (!el) return 0
    const rect = el.getBoundingClientRect()
    return Math.min(1, Math.max(0, (clientX - rect.left) / rect.width))
  }, [])

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    setDragging(true)
    onScrub(calcFraction(e.clientX))
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return
    onScrub(calcFraction(e.clientX))
  }

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragging) {
      e.currentTarget.releasePointerCapture(e.pointerId)
      setDragging(false)
    }
  }

  return (
    <div
      className="fixed bottom-3 inset-x-0 z-40 px-3 sm:px-6 pb-[env(safe-area-inset-bottom)] pointer-events-none"
      aria-label="Portfolio timeline scrubber"
    >
      <div
        className={`max-w-[920px] mx-auto pointer-events-auto rounded-xl bg-[#101010]/88 backdrop-blur-md shadow-[0_14px_40px_rgba(0,0,0,0.58)] px-3 sm:px-4 py-2 flex items-center gap-3 border transition-all duration-300 ${
          highlighted
            ? 'border-white/75 ring-2 ring-white/35'
            : 'border-white/14'
        }`}
        data-editor-ui="true"
      >
        {/* Timecode chip */}
        <div className="hidden sm:flex items-center gap-2 shrink-0 pr-2 border-r border-white/12">
          <span className="w-1.5 h-1.5 rounded-full bg-[#eceae7] rec-dot" />
          <span className="font-tc text-[10.5px] text-[#eceae7] tracking-[0.06em]">
            {timecode}
          </span>
        </div>

        {/* Interactive clip track */}
        <div
          ref={trackRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className={`relative flex-1 h-7 rounded-md bg-white/[0.04] border border-white/10 overflow-hidden select-none touch-none ${
            dragging ? 'cursor-grabbing' : 'cursor-pointer'
          }`}
          role="slider"
          aria-label="Scrub portfolio timeline"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress * 100)}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') onScrub(Math.min(1, progress + 0.08))
            if (e.key === 'ArrowLeft') onScrub(Math.max(0, progress - 0.08))
          }}
        >
          {/* Clip blocks */}
          <div className="absolute inset-0 grid grid-cols-6 gap-[2px] p-[2px]">
            {TIMELINE_MARKERS.map((clip) => {
              const isActive = activeSection === clip.id
              return (
                <button
                  key={clip.id}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    onJump(clip.id)
                  }}
                  className={`relative rounded-[3px] flex items-center justify-center text-[7.5px] sm:text-[9px] font-semibold tracking-[0.06em] sm:tracking-[0.12em] uppercase transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-[#eceae7]/24 text-white'
                      : 'bg-white/[0.04] text-white/45 hover:bg-white/12 hover:text-white/80'
                  }`}
                >
                  <span className="truncate px-1">{clip.label}</span>
                </button>
              )
            })}
          </div>

          {/* Subtle progress fill */}
          <div
            className="absolute inset-y-0 left-0 bg-[#eceae7]/10 pointer-events-none"
            style={{ width: `${progress * 100}%` }}
          />

          {/* Timeline bookmark markers dropped with Timeline tool */}
          {bookmarks.map((bm) => (
            <button
              key={bm.id}
              type="button"
              title={`Marker · ${bm.timecode}`}
              aria-label={`Jump to marker at ${bm.timecode}`}
              onClick={(e) => {
                e.stopPropagation()
                onScrub(bm.fraction)
              }}
              className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-2.5 h-2.5 rotate-45 bg-[#eceae7] border border-[#111111] z-10 hover:scale-125 transition-transform cursor-pointer"
              style={{ left: `${Math.min(98, Math.max(2, bm.fraction * 100))}%` }}
            />
          ))}

          {/* Razor playhead needle */}
          <div
            className="absolute top-0 bottom-0 w-[2px] bg-[#f6f5f2] shadow-[0_0_8px_rgba(255,255,255,0.8)] pointer-events-none"
            style={{
              left: `${Math.min(99.5, Math.max(0.5, progress * 100))}%`,
              transform: 'translateX(-50%)',
            }}
          >
            <span className="absolute -top-[1px] left-1/2 -translate-x-1/2 w-2 h-2 bg-[#f6f5f2] rotate-45 rounded-[1px]" />
          </div>
        </div>

        {/* Percent / frame hint */}
        <span className="hidden sm:inline-block shrink-0 font-tc text-[10px] text-white/55 w-9 text-right">
          {String(Math.round(progress * 100)).padStart(2, '0')}%
        </span>
      </div>
    </div>
  )
}
