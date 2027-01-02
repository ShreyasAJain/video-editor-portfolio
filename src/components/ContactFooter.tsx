import React, { useState } from 'react'
import { Check, Copy, Github, Instagram, Linkedin } from 'lucide-react'
import { PROFILE, SERVICES_LIST } from '../data/portfolio'
import { RippedPaperStrip, SketchCrown, StarBadge, TornEdgeDarkFooter } from './PaperGraphics'

export const ContactFooter: React.FC = () => {
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null)

  const copyText = async (value: string, field: 'phone' | 'email') => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedField(field)
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev))
      }, 1800)
    } catch {
      // Clipboard API fallback ignored gracefully
    }
  }

  return (
    <footer
      id="contact"
      className="on-paper relative overflow-x-clip bg-[#eceae7] text-[#111111]"
    >
      {/* Upper dark matte half */}
      <div className="film-grain relative bg-[#111111] text-white pt-20 sm:pt-28 pb-16 sm:pb-24 px-5 sm:px-8 overflow-x-clip">
        <div className="relative max-w-[1160px] mx-auto flex flex-col items-center justify-center text-center select-none">
          {/* Sketchy white crown accent */}
          <div className="crown-draw-wrap absolute -top-8 sm:-top-10 right-[2%] sm:right-[6%] md:right-[10%] w-[72px] sm:w-[98px] h-[52px] sm:h-[70px] rotate-[10deg] z-20 pointer-events-none">
            <SketchCrown variant="light" />
          </div>

          {/* Ghosted display + ripped paper slash */}
          <div className="relative w-full max-w-[760px] flex items-center justify-center py-2">
            <span
              className="font-display text-[clamp(4.4rem,13vw,9.5rem)] leading-[0.88] text-white/12 tracking-[0.02em]"
              aria-hidden="true"
            >
              LET&apos;S EDIT
            </span>

            <div className="footer-rip-band absolute inset-x-[4%] sm:inset-x-[6%] top-1/2 -translate-y-1/2 aspect-[620/132] -rotate-[2.4deg] drop-shadow-[0_18px_36px_rgba(0,0,0,0.62)] z-10">
              <RippedPaperStrip />
              <h2 className="absolute inset-0 flex items-center justify-center font-display text-[clamp(2.8rem,8.4vw,6.2rem)] leading-none text-[#111111] tracking-[0.025em]">
                LET&apos;S EDIT
              </h2>
            </div>

            <div
              className="scotch-tape w-[98px] h-[30px] left-1/2 -translate-x-1/2 -top-4 rotate-[28deg] z-20"
              aria-hidden="true"
            />
          </div>

          <div className="font-display text-[clamp(3.8rem,12.5vw,9.2rem)] leading-[0.86] text-white tracking-[0.02em] mt-1">
            TOGETHER
          </div>
        </div>
      </div>

      {/* Torn dark ridge transitioning to warm paper bottom bar */}
      <div className="relative -mt-[2px] w-full">
        <TornEdgeDarkFooter className="h-[46px] sm:h-[72px] lg:h-[88px]" />
        <StarBadge className="absolute left-[10%] sm:left-[14%] top-1/2 -translate-y-[38%] z-20" />
      </div>

      {/* Lower warm paper contact strip */}
      <div className="paper-grain relative z-10 pt-8 sm:pt-10 pb-24 sm:pb-24">
        {/* Continuous seamless services ribbon (no blank gaps on any screen width) */}
        <div className="overflow-hidden border-y border-black/10 py-3.5 mb-10 sm:mb-12">
          <div className="services-ticker-track flex items-center whitespace-nowrap w-max">
            {[0, 1].map((half) => (
              <div key={half} className="flex items-center shrink-0" aria-hidden={half === 1}>
                {[0, 1, 2].map((repeat) => (
                  <React.Fragment key={`${half}-${repeat}`}>
                    {SERVICES_LIST.map((service) => (
                      <span key={`${half}-${repeat}-${service}`} className="flex items-center shrink-0">
                        <span className="font-display text-[20px] sm:text-[26px] tracking-[0.06em] text-[#111111] px-6">
                          {service}
                        </span>
                        <span className="text-[#888] font-bold">|</span>
                      </span>
                    ))}
                  </React.Fragment>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* 3-column contact grid matching PDF */}
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-3 gap-9 md:gap-6 items-end">
          {/* Contact details with in-place copy confirmation */}
          <div>
            <h3 className="font-display text-3xl sm:text-[2.3rem] text-[#111111] mb-3">
              Contact Me
            </h3>
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <a
                  href={PROFILE.phoneHref}
                  className="text-[14px] font-semibold text-[#222222] hover:text-[#111111] underline-offset-4 hover:underline"
                >
                  {PROFILE.phoneDisplay}
                </a>
                <button
                  type="button"
                  onClick={() => copyText(PROFILE.phoneDisplay, 'phone')}
                  aria-label="Copy phone number"
                  className="btn-tactile inline-flex items-center gap-1 rounded-full border border-black/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.08em] text-[#333] hover:bg-[#111111] hover:text-[#eceae7] cursor-pointer"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="w-2.5 h-2.5" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-2.5 h-2.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-[14px] font-semibold text-[#222222] hover:text-[#111111] underline-offset-4 hover:underline break-all"
                >
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={() => copyText(PROFILE.email, 'email')}
                  aria-label="Copy email address"
                  className="btn-tactile inline-flex items-center gap-1 rounded-full border border-black/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.08em] text-[#333] hover:bg-[#111111] hover:text-[#eceae7] cursor-pointer"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="w-2.5 h-2.5" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-2.5 h-2.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Center site & location (non-link) */}
          <div className="md:text-center">
            <span className="inline-block text-[17px] sm:text-[19px] font-extrabold tracking-[0.14em] uppercase text-[#111111] border-b-2 border-[#111111] pb-1 mb-2 select-text">
              cam-dotexe.vercel.app
            </span>
            <p className="text-[11px] tracking-[0.14em] uppercase text-[#4d4d4d]">
              {PROFILE.location} · Freelance &amp; Creator Collaborations
            </p>
          </div>

          {/* Right monochrome social icons */}
          <div className="flex flex-col md:items-end gap-2.5">
            <div className="flex items-center gap-2.5">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="btn-tactile w-10 h-10 rounded-full border-2 border-[#111111] text-[#111111] hover:bg-[#111111] hover:text-[#eceae7] flex items-center justify-center"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram @cam.dotexe"
                className="btn-tactile w-10 h-10 rounded-full border-2 border-[#111111] text-[#111111] hover:bg-[#111111] hover:text-[#eceae7] flex items-center justify-center"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="btn-tactile w-10 h-10 rounded-full border-2 border-[#111111] text-[#111111] hover:bg-[#111111] hover:text-[#eceae7] flex items-center justify-center"
              >
                <Github className="w-4 h-4" />
              </a>
            </div>
            <a
              href={PROFILE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[12.5px] font-bold tracking-[0.1em] uppercase text-[#111111] hover:underline underline-offset-4"
            >
              {PROFILE.handle}
            </a>
          </div>
        </div>

        {/* Bottom quiet copyright */}
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 mt-10 pt-5 border-t border-black/10 flex flex-wrap items-center justify-between gap-2 text-[10.5px] tracking-[0.16em] uppercase text-[#5c5c5c]">
          <span>{PROFILE.name} — Editor Portfolio</span>
          <span>{PROFILE.year}</span>
        </div>
      </div>
    </footer>
  )
}
