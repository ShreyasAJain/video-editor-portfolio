import React, { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { PROFILE, TIMELINE_MARKERS } from '../data/portfolio'

interface TopChromeProps {
  activeSection: string
  timecode: string
  onNavigate: (id: string) => void
}

export const TopChrome: React.FC<TopChromeProps> = ({
  activeSection,
  timecode,
  onNavigate,
}) => {
  const [menuOpen, setMenuOpen] = useState(false)
  const isLightSection = activeSection === 'about' || activeSection === 'craft'

  const handleNav = (id: string) => {
    setMenuOpen(false)
    onNavigate(id)
  }

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
          isLightSection
            ? 'bg-[#eceae7]/82 text-[#111111] border-b border-black/10'
            : 'bg-[#0b0b0b]/72 text-[#f6f5f2] border-b border-white/10'
        } backdrop-blur-md`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 h-14 flex items-center justify-between gap-4">
          {/* Brand wordmark */}
          <button
            type="button"
            onClick={() => handleNav('cover')}
            className="btn-tactile flex items-center gap-2.5 text-left whitespace-nowrap cursor-pointer"
          >
            <span
              className={`w-2 h-2 rounded-full rec-dot ${
                isLightSection ? 'bg-[#111111]' : 'bg-[#eceae7]'
              }`}
            />
            <span className="text-[12px] sm:text-[13px] font-semibold tracking-[0.16em] uppercase">
              {PROFILE.name}
            </span>
          </button>

          {/* Desktop navigation */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
            {TIMELINE_MARKERS.filter((m) => m.id !== 'cover').map((item) => {
              const isActive = activeSection === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`btn-tactile relative px-3.5 py-1.5 rounded-full text-[11px] font-semibold tracking-[0.14em] uppercase cursor-pointer ${
                    isActive
                      ? isLightSection
                        ? 'bg-[#111111] text-[#eceae7]'
                        : 'bg-[#eceae7] text-[#111111]'
                      : isLightSection
                      ? 'text-[#3a3a3a] hover:text-[#111111] hover:bg-black/6'
                      : 'text-[#bdbdbd] hover:text-white hover:bg-white/8'
                  }`}
                >
                  {item.label}
                </button>
              )
            })}
          </nav>

          {/* Right readout + mobile toggle */}
          <div className="flex items-center gap-3">
            <div
              className={`hidden sm:flex items-center gap-2 text-[11px] font-tc px-2.5 py-1 rounded-full border ${
                isLightSection
                  ? 'border-black/15 text-[#2a2a2a]'
                  : 'border-white/15 text-[#d4d4d4]'
              }`}
              title="Live scroll timecode at 24fps"
            >
              <span>{timecode}</span>
              <span className="opacity-40">|</span>
              <span className="tracking-[0.08em]">24FPS</span>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              className={`md:hidden btn-tactile p-2 rounded-full border cursor-pointer ${
                isLightSection ? 'border-black/15 text-[#111]' : 'border-white/20 text-white'
              }`}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 md:hidden bg-[#0a0a0a]/96 backdrop-blur-lg flex flex-col justify-center px-8 gap-2 backdrop-enter"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          {TIMELINE_MARKERS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className={`btn-tactile flex items-baseline gap-4 py-3 border-b border-white/10 text-left cursor-pointer ${
                activeSection === item.id ? 'text-white' : 'text-white/55'
              }`}
            >
              <span className="font-tc text-xs text-white/45">{item.code}</span>
              <span className="font-display text-4xl tracking-[0.02em]">{item.label}</span>
            </button>
          ))}
          <div className="mt-8 flex items-center justify-between text-xs tracking-[0.16em] uppercase text-white/60">
            <span>{PROFILE.handle}</span>
            <span className="font-tc">{timecode} · 24FPS</span>
          </div>
        </div>
      )}
    </>
  )
}
