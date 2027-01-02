import React, { useState } from 'react'
import {
  APPROACH_ITEMS,
  CORE_CRAFT,
  EDITING_TYPES,
  TOOLS,
  WORKFLOW_STEPS,
} from '../data/portfolio'

const DAVINCI_PATH =
  'M11.961 4.353c-1.976.089-3.204 1.658-3.214 3.29.019 1.443 1.635 3.481 2.884 4.53.12.099.154.109.33.18.062.025.198-.047.327-.135.36-.245.993-.947 1.648-1.738a7.67 7.67 0 0 0 1.031-1.683c.409-.89.261-1.599.235-1.888a3.983 3.983 0 0 0-.99-1.692 3.36 3.36 0 0 0-2.251-.864zm4.172 7.922a10.185 10.185 0 0 0-3.244.61c-.15.058-.26.1-.374.17-.057.036-.11.135-.105.292.017.433.29 1.278.624 2.27.384 1.135 1.066 2.27 1.844 2.74a3.23 3.23 0 0 0 2.53.342c.832-.243 1.595-.868 1.962-1.546.986-1.818.19-3.548-1.121-4.417-.447-.296-1.133-.445-1.89-.46-.074 0-.15-.002-.226-.001zm-8.432.038a6.201 6.201 0 0 0-.752.047c-.596.078-.932.273-1.29.51a3.177 3.177 0 0 0-1.365 1.979c-.075.552-.086 1.053.033 1.507.433 1.389 1.326 2.222 2.847 2.452.636.028 1.37-.063 1.99-.45 1.269-.782 2.08-3.17 2.412-4.742.053-.176.035-.357-.013-.42-.005-.067-.044-.113-.19-.183-.398-.192-1.32-.417-2.375-.6a7.68 7.68 0 0 0-1.297-.1z'

const CAPCUT_PATH =
  'M24 6.442V2.671l-4.5 2.364V4.91c.002-1.505-1.07-2.411-2.617-2.411H2.62C.985 2.5 0 3.407 0 4.91V8.72L6.304 12 0 15.316v3.8C0 20.595.992 21.5 2.62 21.5h14.26c1.547 0 2.618-.907 2.618-2.382v-.197L24 21.312v-3.81L13.533 12 24 6.442zM9.904 13.873l7.736 4.083H2.14l7.764-4.083zm7.68-7.828L9.904 10.102 2.14 6.045h15.444z'

const ToolBadge: React.FC<{ abbr: string; logo?: 'davinci' | 'capcut'; tier: 'primary' | 'basics' | 'mobile' }> = ({
  abbr,
  logo,
  tier,
}) => {
  const baseClass = `relative w-11 h-11 rounded-[9px] shrink-0 overflow-hidden flex items-center justify-center font-extrabold text-[15px] tracking-[0.02em] ${
    tier === 'mobile'
      ? 'border-[1.8px] border-white/85 text-white bg-transparent'
      : 'bg-[#f6f5f2] text-[#111111]'
  }`

  if (logo === 'davinci') {
    return (
      <div className={baseClass} aria-hidden="true">
        {/* Monochrome default */}
        <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor">
          <path d={DAVINCI_PATH} />
        </svg>
        {/* Official brand color layer (revealed smoothly via Saturation slider) */}
        <div
          className="chroma-reveal absolute inset-0 rounded-[9px] bg-[#1e293b] flex items-center justify-center"
          aria-hidden="true"
        >
          <svg viewBox="0 0 24 24" className="w-7 h-7">
            <path
              d="M11.961 4.353c-1.976.089-3.204 1.658-3.214 3.29.019 1.443 1.635 3.481 2.884 4.53.12.099.154.109.33.18.062.025.198-.047.327-.135.36-.245.993-.947 1.648-1.738a7.67 7.67 0 0 0 1.031-1.683c.409-.89.261-1.599.235-1.888a3.983 3.983 0 0 0-.99-1.692 3.36 3.36 0 0 0-2.251-.864z"
              fill="#f15b40"
            />
            <path
              d="M16.133 12.275a10.185 10.185 0 0 0-3.244.61c-.15.058-.26.1-.374.17-.057.036-.11.135-.105.292.017.433.29 1.278.624 2.27.384 1.135 1.066 2.27 1.844 2.74a3.23 3.23 0 0 0 2.53.342c.832-.243 1.595-.868 1.962-1.546.986-1.818.19-3.548-1.121-4.417-.447-.296-1.133-.445-1.89-.46-.074 0-.15-.002-.226-.001z"
              fill="#32a8e2"
            />
            <path
              d="M7.701 12.313a6.201 6.201 0 0 0-.752.047c-.596.078-.932.273-1.29.51a3.177 3.177 0 0 0-1.365 1.979c-.075.552-.086 1.053.033 1.507.433 1.389 1.326 2.222 2.847 2.452.636.028 1.37-.063 1.99-.45 1.269-.782 2.08-3.17 2.412-4.742.053-.176.035-.357-.013-.42-.005-.067-.044-.113-.19-.183-.398-.192-1.32-.417-2.375-.6a7.68 7.68 0 0 0-1.297-.1z"
              fill="#45c466"
            />
          </svg>
        </div>
      </div>
    )
  }

  if (logo === 'capcut') {
    return (
      <div className={baseClass} aria-hidden="true">
        <svg viewBox="0 0 24 24" className="w-[22px] h-[22px]" fill="currentColor">
          <path d={CAPCUT_PATH} />
        </svg>
        <div
          className="chroma-reveal absolute inset-0 rounded-[9px] bg-[#000000] border border-[#00e5ff]/70 flex items-center justify-center text-white"
          aria-hidden="true"
        >
          <svg viewBox="0 0 24 24" className="w-[22px] h-[22px]" fill="#ffffff">
            <path d={CAPCUT_PATH} />
          </svg>
        </div>
      </div>
    )
  }

  const colorStyle =
    abbr === 'Pr'
      ? 'bg-[#00005b] text-[#9999ff] border border-[#9999ff]/55'
      : abbr === 'Ae'
      ? 'bg-[#00005b] text-[#9999ff] border border-[#9999ff]/55'
      : 'bg-[#111111] text-[#ffd600] border border-[#ffd600]/80'

  return (
    <div className={baseClass}>
      <span>{abbr}</span>
      <div
        className={`chroma-reveal absolute inset-0 rounded-[9px] flex items-center justify-center font-extrabold text-[15px] ${colorStyle}`}
        aria-hidden="true"
      >
        {abbr}
      </div>
    </div>
  )
}

export const CraftSection: React.FC = () => {
  const [selectedTool, setSelectedTool] = useState<string>(TOOLS[0].abbr)

  return (
    <section
      id="craft"
      className="on-paper paper-grain relative bg-[#eceae7] text-[#111111] px-4 sm:px-8 lg:px-12 pb-20 sm:pb-28 overflow-x-clip"
    >
      <div className="relative max-w-[1320px] mx-auto">
        {/* Corner translucent scotch tape strips pinning the slab */}
        <div
          className="scotch-tape scotch-tape-light w-[124px] h-[36px] -right-3 -top-3 rotate-[24deg] z-30 hidden sm:block"
          aria-hidden="true"
        />
        <div
          className="scotch-tape scotch-tape-light w-[124px] h-[36px] -left-4 -bottom-4 -rotate-[32deg] z-30 hidden sm:block"
          aria-hidden="true"
        />

        {/* Matte black floating slab */}
        <div className="film-grain craft-slab relative rounded-[6px] bg-[#111111] text-white shadow-[0_32px_80px_rgba(0,0,0,0.34)] overflow-hidden p-7 sm:p-11 lg:p-14">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Column 1: Skills */}
            <div className="lg:col-span-4">
              <h2 className="reveal-up font-display text-[clamp(2.4rem,4.5vw,3.3rem)] text-white mb-6">
                Skills
              </h2>

              <div className="mb-6">
                <h3 className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#a3a3a3] mb-3">
                  Types of Editing
                </h3>
                <ul className="space-y-2">
                  {EDITING_TYPES.map((item) => (
                    <li
                      key={item}
                      className="text-[13.5px] font-medium tracking-[0.04em] uppercase text-[#e6e6e6] flex items-center gap-2.5"
                    >
                      <span className="w-2 h-[1.5px] bg-white/45 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#a3a3a3] mb-3">
                  Core Craft
                </h3>
                <ul className="space-y-2">
                  {CORE_CRAFT.map((item) => (
                    <li
                      key={item}
                      className="text-[13.5px] font-medium tracking-[0.04em] uppercase text-[#e6e6e6] flex items-center gap-2.5"
                    >
                      <span className="w-2 h-[1.5px] bg-white/45 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Column 2: Interactive Tools */}
            <div className="lg:col-span-4">
              <h2 className="reveal-up font-display text-[clamp(2.4rem,4.5vw,3.3rem)] text-white mb-6">
                Tools
              </h2>

              <div className="space-y-2.5">
                {TOOLS.map((tool) => {
                  const isOpen = selectedTool === tool.abbr
                  return (
                    <button
                      key={tool.abbr}
                      type="button"
                      onClick={() => setSelectedTool(tool.abbr)}
                      aria-expanded={isOpen}
                      className={`tool-row btn-tactile w-full text-left rounded-xl p-3 flex items-start gap-3.5 border cursor-pointer ${
                        isOpen
                          ? 'bg-white/[0.08] border-white/30'
                          : 'bg-white/[0.02] border-white/8 hover:bg-white/[0.05] hover:border-white/20'
                      }`}
                    >
                      <ToolBadge abbr={tool.abbr} logo={tool.logo} tier={tool.tier} />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-0.5">
                          <span className="text-[15px] font-bold text-white">{tool.name}</span>
                          {tool.tier !== 'primary' && (
                            <span
                              className={`text-[9px] font-extrabold tracking-[0.12em] uppercase px-1.5 py-[2px] rounded-[3px] border ${
                                tool.tier === 'mobile'
                                  ? 'bg-white text-[#111111] border-white'
                                  : 'border-white/35 text-[#d4d4d4]'
                              }`}
                            >
                              {tool.level}
                            </span>
                          )}
                        </div>
                        <p className="text-[12.5px] leading-[1.45] text-[#b8b8b8]">
                          {isOpen ? tool.details : tool.desc}
                        </p>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Column 3: Approach to Editing */}
            <div className="lg:col-span-4">
              <h2 className="reveal-up font-display text-[clamp(2.4rem,4.5vw,3.3rem)] text-white mb-6 leading-[0.94]">
                Approach
                <br />
                to Editing
              </h2>

              <div className="space-y-5">
                {APPROACH_ITEMS.map((item) => (
                  <div
                    key={item.title}
                    className="border-l-2 border-white/22 pl-4"
                  >
                    <p className="text-[13.5px] leading-[1.6] text-[#d4d4d4]">
                      <strong className="text-white uppercase tracking-[0.04em] font-bold">
                        {item.title}:
                      </strong>{' '}
                      {item.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Workflow Timeline Rail */}
          <div className="relative z-10 mt-12 pt-6 border-t border-white/15">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
              {WORKFLOW_STEPS.map((step, idx) => (
                <div key={step.code} className="workflow-step flex items-center gap-3">
                  <span className="font-tc text-[10px] text-white/45 border border-white/18 rounded px-1.5 py-0.5">
                    {step.code}
                  </span>
                  <div className="min-w-0">
                    <div className="text-[12px] font-bold tracking-[0.12em] uppercase text-white flex items-center gap-2">
                      <span>{step.label}</span>
                      {idx < WORKFLOW_STEPS.length - 1 && (
                        <span className="hidden lg:inline text-white/30">→</span>
                      )}
                    </div>
                    <div className="text-[11px] text-[#9e9e9e] truncate">{step.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[10.5px] tracking-[0.16em] uppercase text-[#9b9b9b]">
              <span>Formats: 9:16 Vertical · 16:9 Cinema Reels · Edited Stills &amp; Short Films</span>
              <span>Workflow: Shoot → Cut → Grade → Sound Sync</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
