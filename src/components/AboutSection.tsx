import React from 'react'
import { Download, FileText } from 'lucide-react'
import { EXPERIENCE, PROFILE } from '../data/portfolio'
import { SketchCrown, StarBadge, TornEdgeDarkTop } from './PaperGraphics'

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="on-paper paper-grain relative bg-[#eceae7] text-[#111111] overflow-x-clip pb-20 sm:pb-28"
    >
      {/* Authentic ripped dark top edge transitioning seamlessly from hero */}
      <div className="relative -mt-[2px] w-full overflow-hidden">
        <TornEdgeDarkTop className="h-[54px] sm:h-[86px] lg:h-[104px]" />
      </div>

      <div className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 pt-8 sm:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left editorial bio & experience ledger */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <h2 className="reveal-up font-display text-[clamp(3.1rem,7vw,5.25rem)] text-[#111111] mb-3">
              About Me
            </h2>
            <p className="reveal-up text-[15px] sm:text-[17px] font-extrabold tracking-[0.1em] uppercase text-[#111111] mb-2">
              {PROFILE.role}
            </p>
            <p className="reveal-up text-[19px] sm:text-[22px] font-normal leading-[1.3] text-[#222222] max-w-[540px] mb-4">
              {PROFILE.headlineSub}
            </p>
            <p className="reveal-up text-[14.5px] sm:text-[15.5px] leading-[1.68] text-[#3a3a3a] max-w-[580px] mb-8">
              {PROFILE.bio}
            </p>

            {/* Relevant Experience ledger */}
            <div className="reveal-up">
              <div className="text-[11px] font-extrabold tracking-[0.2em] uppercase text-[#111111] border-b-2 border-[#111111] pb-2 mb-4 flex items-center justify-between">
                <span>Relevant Experience</span>
                <span className="font-tc font-medium text-[10px] tracking-[0.06em] text-[#555]">
                  {PROFILE.education.score}
                </span>
              </div>

              <div className="divide-y divide-black/12">
                {EXPERIENCE.map((item) => (
                  <div
                    key={item.role}
                    className="py-3.5 grid grid-cols-1 sm:grid-cols-[138px_1fr] gap-1 sm:gap-5 items-baseline"
                  >
                    <span className="text-[11px] font-extrabold tracking-[0.08em] uppercase text-[#4a4a4a]">
                      {item.period}
                    </span>
                    <div>
                      <p className="text-[14px] leading-[1.52] text-[#222222]">
                        <strong className="font-bold text-[#111111]">
                          {item.role} ({item.org.split(' · ')[0]})
                        </strong>{' '}
                        — {item.summary}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Education compact strip */}
              <div className="mt-4 pt-3.5 border-t border-black/15 flex flex-wrap items-baseline justify-between gap-2 text-[12.5px] text-[#3b3b3b]">
                <span>
                  <strong className="text-[#111111]">{PROFILE.education.degree}</strong> ·{' '}
                  {PROFILE.education.school}
                </span>
                <span className="font-tc text-[11px] text-[#555]">
                  {PROFILE.education.period}
                </span>
              </div>

              {/* Real downloadable PDF actions */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={PROFILE.downloads.portfolioPdf}
                  download="Shreyas_A_Jain_Video_Editor_Resume.pdf"
                  className="btn-tactile inline-flex items-center gap-2 rounded-full bg-[#111111] text-[#eceae7] hover:bg-[#2a2a2a] px-5 py-2.5 text-[11.5px] font-bold tracking-[0.12em] uppercase"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Creative Resume PDF</span>
                </a>
                <a
                  href={PROFILE.downloads.atsResume}
                  download="Shreyas_A_Jain_Video_Editor_ATS_Resume.pdf"
                  className="btn-tactile inline-flex items-center gap-2 rounded-full border-2 border-[#111111] text-[#111111] hover:bg-[#111111] hover:text-[#eceae7] px-5 py-2.5 text-[11.5px] font-bold tracking-[0.12em] uppercase"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>ATS Resume PDF</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right monochrome matte-black portrait arch */}
          <div className="lg:col-span-6 order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[440px] sm:max-w-[480px] aspect-[46/50] mt-6 lg:mt-0">
              {/* Matte black arch */}
              <div
                className="portrait-arch absolute inset-x-4 bottom-0 top-[10%] rounded-tl-[200px] rounded-tr-[16px] rounded-bl-[14px] rounded-br-[14px] bg-[#111111] shadow-[0_32px_70px_rgba(0,0,0,0.28)]"
                aria-hidden="true"
              />

              {/* Curved SVG label drifting along arch */}
              <svg
                className="arch-text-svg absolute left-0 top-[6%] w-[56%] h-[62%] pointer-events-none z-20"
                viewBox="0 0 265 310"
                aria-hidden="true"
              >
                <defs>
                  <path id="editorArchCurve" d="M 38,295 C 34,155 78,68 186,28" />
                </defs>
                <text
                  fill="#ffffff"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                  fontSize="24"
                  fontWeight="500"
                  letterSpacing="0.04em"
                >
                  <textPath className="arch-textpath" href="#editorArchCurve" startOffset="10%">
                    I am An Editor
                  </textPath>
                </text>
              </svg>

              {/* Background-removed B&W cutout portrait */}
              <picture className="portrait-cutout absolute bottom-0 left-1/2 -translate-x-1/2 w-[82%] max-w-[390px] z-20 pointer-events-none select-none">
                <source srcSet="/images/shreyas-portrait.webp" type="image/webp" />
                <img
                  src="/images/shreyas-portrait.png"
                  alt="Portrait of Shreyas A Jain, Video Editor"
                  className="w-full h-auto block object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.34)]"
                />
              </picture>

              {/* Hand-drawn sketchy crown drawing itself on scroll */}
              <div className="crown-draw-wrap absolute -top-[4%] left-[44%] -translate-x-1/2 w-[92px] sm:w-[112px] h-[66px] sm:h-[78px] -rotate-[8deg] z-30">
                <SketchCrown variant="dark" />
              </div>

              {/* Circular film stamp */}
              <div
                className="magnetic-stamp absolute right-[-2%] sm:right-[-6%] top-[12%] w-[96px] h-[96px] sm:w-[112px] sm:h-[112px] rounded-full border-[3px] border-[#111111] bg-[#eceae7] flex flex-col items-center justify-center gap-1 shadow-[0_12px_28px_rgba(0,0,0,0.18)] rotate-[8deg] z-30"
                aria-hidden="true"
              >
                <svg
                  width="30"
                  height="30"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#111111"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="6" width="14" height="12" rx="2" />
                  <polygon points="22 8 16 12 22 16 22 8" fill="#111111" />
                </svg>
                <span className="font-display text-[12px] tracking-[0.08em] text-[#111111]">
                  REC · 24FPS
                </span>
              </div>

              {/* Translucent tape strip */}
              <div
                className="scotch-tape scotch-tape-light w-[104px] h-[30px] right-[-4%] top-[44%] -rotate-[24deg] z-30"
                aria-hidden="true"
              />

              {/* Star badge */}
              <StarBadge className="absolute right-[0%] bottom-[5%] z-30" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
