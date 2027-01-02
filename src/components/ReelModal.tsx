import React, { useEffect } from 'react'
import { ArrowUpRight, ChevronLeft, ChevronRight, Heart, X } from 'lucide-react'
import type { ReelItem } from '../data/portfolio'

interface ReelModalProps {
  reel: ReelItem | null
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}

export const ReelModal: React.FC<ReelModalProps> = ({
  reel,
  onClose,
  onPrev,
  onNext,
}) => {
  useEffect(() => {
    if (!reel) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onPrev()
      if (e.key === 'ArrowRight') onNext()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [reel, onClose, onPrev, onNext])

  if (!reel) return null

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6 bg-black/82 backdrop-blur-md backdrop-enter"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reel-modal-title"
      data-lenis-prevent
      onClick={onClose}
    >
      <div
        className="monitor-enter relative w-full max-w-[960px] rounded-2xl bg-[#111111] border border-white/18 shadow-[0_32px_90px_rgba(0,0,0,0.82)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top sprocket monitor bar */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-white/12 bg-[#0c0c0c]">
          <div className="flex items-center gap-3 text-[11px] font-tc text-white/70">
            <span className="w-2 h-2 rounded-full bg-[#eceae7] rec-dot" />
            <span>MONITOR · CLIP {reel.index} / 07</span>
            <span className="hidden sm:inline text-white/30">|</span>
            <span className="hidden sm:inline text-white/55">{reel.format}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onPrev}
              className="btn-tactile p-1.5 rounded-full border border-white/15 text-white/80 hover:bg-white/12 cursor-pointer"
              aria-label="Previous reel"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onNext}
              className="btn-tactile p-1.5 rounded-full border border-white/15 text-white/80 hover:bg-white/12 cursor-pointer"
              aria-label="Next reel"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="btn-tactile ml-1 p-1.5 rounded-full border border-white/15 text-white/80 hover:bg-[#eceae7] hover:text-[#111111] cursor-pointer"
              aria-label="Close reel preview"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body split: media + editorial notes */}
        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-7 bg-[#080808] flex items-center justify-center p-4 sm:p-6 relative min-h-[260px]">
            <picture className="w-full flex items-center justify-center">
              <source srcSet={reel.image} type="image/webp" />
              <img
                src={reel.fallbackImage}
                alt={reel.title}
                className={`rounded-lg border border-white/12 object-cover shadow-2xl ${
                  reel.aspect === '9/16'
                    ? 'max-h-[420px] w-auto aspect-[9/16]'
                    : reel.aspect === '1/1'
                    ? 'max-h-[380px] w-auto aspect-square'
                    : 'w-full max-h-[380px] aspect-video'
                }`}
              />
            </picture>
            {reel.isTop && (
              <span className="absolute top-6 left-6 bg-[#eceae7] text-[#111111] text-[10px] font-bold tracking-[0.14em] uppercase px-2.5 py-1 rounded-full">
                Top Reel · {reel.likes} Likes
              </span>
            )}
          </div>

          <div className="md:col-span-5 p-6 sm:p-7 flex flex-col justify-between gap-6 border-t md:border-t-0 md:border-l border-white/10">
            <div>
              <div className="flex items-center justify-between gap-2 text-[11px] font-tc text-white/55 mb-2">
                <span>{reel.date}</span>
                {reel.likes !== undefined && (
                  <span className="inline-flex items-center gap-1">
                    <Heart className="w-3.5 h-3.5 fill-white/70 text-white/70" />
                    {reel.likes} likes
                  </span>
                )}
              </div>
              <h3
                id="reel-modal-title"
                className="font-display text-3xl sm:text-4xl text-white leading-[0.96] mb-2"
              >
                {reel.shortTitle}
              </h3>
              <p className="text-sm font-medium text-[#d4d4d4] mb-4">{reel.title}</p>
              <p className="text-[13.5px] leading-relaxed text-[#b4b4b4] mb-5">{reel.notes}</p>

              <div className="space-y-3">
                <div>
                  <div className="text-[10px] font-semibold tracking-[0.16em] uppercase text-white/45 mb-2">
                    Craft Focus
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {reel.craftTags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/12 text-[#eceae7]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] font-semibold tracking-[0.16em] uppercase text-white/45 mb-2">
                    Tools Used
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {reel.software.map((sw) => (
                      <span
                        key={sw}
                        className="text-[11px] px-2.5 py-1 rounded-full border border-white/25 text-white/85"
                      >
                        {sw}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <a
              href={reel.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-tactile w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#eceae7] text-[#111111] hover:bg-white py-3 px-5 text-xs font-extrabold tracking-[0.14em] uppercase"
            >
              <span>Watch Reel on Instagram</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Bottom sprocket track decoration */}
        <div className="h-3 bg-[#0a0a0a] border-t border-white/10 sprocket-strip" aria-hidden="true" />
      </div>
    </div>
  )
}
