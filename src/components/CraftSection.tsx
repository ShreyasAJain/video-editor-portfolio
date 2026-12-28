import React, { useState } from 'react'
import {
  APPROACH_ITEMS,
  CORE_CRAFT,
  EDITING_TYPES,
  TOOLS,
  WORKFLOW_STEPS,
} from '../data/portfolio'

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
                      className={`btn-tactile w-full text-left rounded-xl p-3 flex items-start gap-3.5 border cursor-pointer ${
                        isOpen
                          ? 'bg-white/[0.08] border-white/30'
                          : 'bg-white/[0.02] border-white/8 hover:bg-white/[0.05] hover:border-white/20'
                      }`}
                    >
                      <div
                        className={`w-11 h-11 rounded-[9px] shrink-0 flex items-center justify-center font-extrabold text-[15px] tracking-[0.02em] ${
                          tool.tier === 'mobile'
                            ? 'border-[1.8px] border-white/85 text-white bg-transparent'
                            : 'bg-[#f6f5f2] text-[#111111]'
                        }`}
                      >
                        {tool.abbr}
                      </div>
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
              <span>Formats: 9:16 Vertical · Rotated 16:9 Cinema Reels · Short Films</span>
              <span>Workflow: Shoot → Cut → Grade → Sound Sync</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
