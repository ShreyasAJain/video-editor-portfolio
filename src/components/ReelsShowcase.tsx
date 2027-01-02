import React, { useState } from 'react'
import { ArrowUpRight, Play } from 'lucide-react'
import { PROFILE, REELS, type ReelItem } from '../data/portfolio'
import { TornEdgePaperTop } from './PaperGraphics'

interface ReelsShowcaseProps {
  onSelectReel: (reel: ReelItem) => void
}

const CornerBrackets: React.FC = () => (
  <>
    <span
      className="viewfinder-corner top-2 left-2 border-t-2 border-l-2 border-white"
      aria-hidden="true"
    />
    <span
      className="viewfinder-corner top-2 right-2 border-t-2 border-r-2 border-white"
      aria-hidden="true"
    />
    <span
      className="viewfinder-corner bottom-2 left-2 border-b-2 border-l-2 border-white"
      aria-hidden="true"
    />
    <span
      className="viewfinder-corner bottom-2 right-2 border-b-2 border-r-2 border-white"
      aria-hidden="true"
    />
  </>
)

const ReelCard: React.FC<{
  reel: ReelItem
  isActive: boolean
  onHover: (id: string | null) => void
  onSelect: (reel: ReelItem) => void
  className?: string
  capClassName?: string
  labelOverride?: string
}> = ({
  reel,
  isActive,
  onHover,
  onSelect,
  className = '',
  capClassName = '',
  labelOverride,
}) => (
  <button
    type="button"
    data-active={isActive ? 'true' : 'false'}
    onMouseEnter={() => onHover(reel.id)}
    onMouseLeave={() => onHover(null)}
    onFocus={() => onHover(reel.id)}
    onBlur={() => onHover(null)}
    onClick={() => onSelect(reel)}
    aria-label={`Preview ${reel.title}`}
    className={`reel-frame group text-left rounded-[6px] cursor-pointer block ${className}`}
  >
    <CornerBrackets />
    <picture className="block w-full h-full">
      <source srcSet={reel.image} type="image/webp" />
      <img
        src={reel.fallbackImage}
        alt={reel.title}
        loading="lazy"
        className="w-full h-full object-cover"
      />
    </picture>
    <div
      className={`absolute inset-x-0 bottom-0 p-3 sm:p-3.5 bg-gradient-to-t from-black/92 via-black/58 to-transparent flex items-end justify-between gap-2 z-10 ${capClassName}`}
    >
      <div className="min-w-0">
        <div className="text-[11px] sm:text-[12px] font-bold tracking-[0.06em] uppercase text-white truncate">
          {labelOverride ?? `${reel.index} / ${reel.shortTitle}`}
        </div>
        <div className="text-[10px] tracking-[0.06em] uppercase text-white/72 truncate">
          {reel.isTop ? `${reel.likes} Likes · Top Reel` : `${reel.subtitle} · ${reel.date}`}
        </div>
      </div>
      <span className="shrink-0 inline-flex items-center gap-1 rounded-full bg-[#eceae7] text-[#111111] px-2.5 py-1 text-[9.5px] font-extrabold tracking-[0.1em] uppercase">
        <Play className="w-2.5 h-2.5 fill-current" />
        Reel
      </span>
    </div>
  </button>
)

export const ReelsShowcase: React.FC<ReelsShowcaseProps> = ({ onSelectReel }) => {
  const [hoveredCinematic, setHoveredCinematic] = useState<string | null>(null)
  const [hoveredCreative, setHoveredCreative] = useState<string | null>(null)
  const [phoneTab, setPhoneTab] = useState<'reels' | 'posts'>('reels')

  const cinematic = REELS.filter((r) => r.category === 'cinematic')
  const creative = REELS.filter((r) => r.category === 'creative')

  const mahabaleshwar = cinematic[0]
  const landslide = cinematic[1]
  const dominar = cinematic[2]
  const littleThings = creative[0]
  const randomFrames = creative[1]
  const artOfNotKnowing = creative[2]
  const nothingPhone = creative[3]

  const phoneItems =
    phoneTab === 'reels' ? REELS.slice(0, 6) : [...REELS].reverse().slice(0, 6)

  return (
    <>
      {/* ==================== BAND 4: CINEMATIC REELS ==================== */}
      <section
        id="reels"
        className="film-grain relative bg-[#111111] text-white overflow-x-clip pb-20 sm:pb-28"
      >
        {/* Torn off-white top divider (lifted above grain for seamless edge) */}
        <div className="relative z-10 w-full -mt-[4px] overflow-hidden leading-none">
          <TornEdgePaperTop className="h-[52px] sm:h-[78px] lg:h-[94px]" />
          <div
            className="scotch-tape scotch-tape-light hidden sm:block w-[120px] h-[34px] left-[4%] -top-2 rotate-[28deg] z-20"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 pt-10 sm:pt-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Heading + Index List */}
            <div className="lg:col-span-5">
              <h2 className="reveal-up font-display text-[clamp(3rem,6.5vw,5rem)] leading-[0.9] text-white mb-4">
                Cinematic
                <br />
                <span className="text-[#969696]">Reels</span>
              </h2>
              <p className="reveal-up text-[14.5px] sm:text-[15.5px] leading-[1.65] text-[#bdbdbd] max-w-[440px] mb-8">
                Travel, atmosphere, and adrenaline cuts built around bold title framing, rotated
                widescreen composition, and music-synced transitions. Select any reel to inspect
                or watch on Instagram.
              </p>

              <div className="reveal-up border-t border-white/14 divide-y divide-white/14">
                {cinematic.map((reel) => {
                  const isActive = hoveredCinematic === reel.id
                  return (
                    <button
                      key={reel.id}
                      type="button"
                      onMouseEnter={() => setHoveredCinematic(reel.id)}
                      onMouseLeave={() => setHoveredCinematic(null)}
                      onClick={() => onSelectReel(reel)}
                      className={`btn-tactile w-full py-4 px-2 -mx-2 rounded-lg flex items-center justify-between gap-4 text-left cursor-pointer transition-colors ${
                        isActive ? 'bg-white/[0.06]' : 'hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="flex items-start gap-3.5 min-w-0">
                        <span className="font-tc text-[12px] text-white/50 pt-0.5 shrink-0">
                          {reel.index}
                        </span>
                        <div className="min-w-0">
                          <div className="text-[15px] font-bold text-white truncate">
                            {reel.title}
                          </div>
                          <div className="text-[11px] tracking-[0.1em] uppercase text-[#9b9b9b] mt-0.5">
                            {reel.tag} · {reel.date}
                            {reel.likes !== undefined ? ` · ${reel.likes} Likes` : ''}
                          </div>
                        </div>
                      </div>
                      <span
                        className={`shrink-0 inline-flex items-center gap-1 rounded-full border px-3 py-1 text-[10px] font-bold tracking-[0.1em] uppercase transition-colors ${
                          isActive
                            ? 'bg-[#eceae7] text-[#111111] border-[#eceae7]'
                            : 'border-white/25 text-white/85'
                        }`}
                      >
                        Watch
                        <ArrowUpRight className="w-3 h-3" />
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Right Asymmetric Taped Collage (Desktop) / Responsive Grid (Mobile) */}
            <div className="lg:col-span-7">
              {/* Mobile/tablet stacked responsive grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:hidden">
                <ReelCard
                  reel={mahabaleshwar}
                  isActive={hoveredCinematic === mahabaleshwar.id}
                  onHover={setHoveredCinematic}
                  onSelect={onSelectReel}
                  className="aspect-video sm:col-span-2"
                />
                <ReelCard
                  reel={landslide}
                  isActive={hoveredCinematic === landslide.id}
                  onHover={setHoveredCinematic}
                  onSelect={onSelectReel}
                  className="aspect-video"
                />
                <ReelCard
                  reel={dominar}
                  isActive={hoveredCinematic === dominar.id}
                  onHover={setHoveredCinematic}
                  onSelect={onSelectReel}
                  className="aspect-[3/4] sm:aspect-video"
                />
              </div>

              {/* Desktop layered collage faithful to reference PDF */}
              <div className="hidden lg:block relative h-[520px] xl:h-[540px] w-full">
                <div className="parallax-reel-a absolute right-0 top-0 w-[64%] aspect-[468/262] z-10">
                  <ReelCard
                    reel={mahabaleshwar}
                    isActive={hoveredCinematic === mahabaleshwar.id}
                    onHover={setHoveredCinematic}
                    onSelect={onSelectReel}
                    className="w-full h-full"
                  />
                </div>

                <div className="parallax-reel-b absolute right-[5%] bottom-0 w-[56%] aspect-[412/232] z-20">
                  <ReelCard
                    reel={landslide}
                    isActive={hoveredCinematic === landslide.id}
                    onHover={setHoveredCinematic}
                    onSelect={onSelectReel}
                    className="w-full h-full"
                  />
                </div>

                <div className="parallax-reel-c absolute left-[2%] top-[10%] w-[36%] aspect-[262/406] z-30">
                  <ReelCard
                    reel={dominar}
                    isActive={hoveredCinematic === dominar.id}
                    onHover={setHoveredCinematic}
                    onSelect={onSelectReel}
                    className="w-full h-full"
                  />
                </div>

                {/* Tape strips pinning the collage */}
                <div
                  className="scotch-tape w-[104px] h-[30px] -right-3 top-5 rotate-[38deg] z-40"
                  aria-hidden="true"
                />
                <div
                  className="scotch-tape w-[92px] h-[26px] left-[31%] top-[22%] -rotate-[26deg] z-40"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== BAND 5: CREATIVE CUTS & @CAM.DOTEXE ==================== */}
      <section
        id="cuts"
        className="film-grain relative bg-[linear-gradient(180deg,#111111_0%,#0c0c0c_48%,#111111_100%)] text-white py-20 sm:py-28 overflow-x-clip"
      >
        <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Collage + Interactive Monochrome iPhone Mockup */}
            <div className="lg:col-span-7 order-2 lg:order-1">
              {/* Mobile/tablet clean layout */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:hidden mb-8">
                <ReelCard
                  reel={littleThings}
                  isActive={hoveredCreative === littleThings.id}
                  onHover={setHoveredCreative}
                  onSelect={onSelectReel}
                  className="aspect-video"
                />
                <ReelCard
                  reel={randomFrames}
                  isActive={hoveredCreative === randomFrames.id}
                  onHover={setHoveredCreative}
                  onSelect={onSelectReel}
                  className="aspect-video"
                />
                <ReelCard
                  reel={artOfNotKnowing}
                  isActive={hoveredCreative === artOfNotKnowing.id}
                  onHover={setHoveredCreative}
                  onSelect={onSelectReel}
                  className="aspect-square"
                />
                {nothingPhone && (
                  <ReelCard
                    reel={nothingPhone}
                    isActive={hoveredCreative === nothingPhone.id}
                    onHover={setHoveredCreative}
                    onSelect={onSelectReel}
                    className="aspect-video"
                  />
                )}
              </div>

              {/* Mobile & tablet compact @cam.dotexe profile card (with Message button) */}
              <div className="lg:hidden mt-6 mb-8 max-w-[340px] mx-auto rounded-[24px] border border-white/15 bg-[#101010] p-4 shadow-[0_20px_48px_rgba(0,0,0,0.62)]">
                <div className="flex items-center gap-3 mb-3">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden border border-white/30 bg-[#1a1a1a] shrink-0">
                    <picture className="block w-full h-full">
                      <source srcSet="/images/shreyas-portrait.webp" type="image/webp" />
                      <img
                        src="/images/shreyas-portrait.png"
                        alt="cam.dotexe avatar"
                        className="w-full h-full object-cover object-top"
                      />
                    </picture>
                    <picture
                      className="chroma-reveal absolute inset-0 block w-full h-full"
                      aria-hidden="true"
                    >
                      <source srcSet="/images/shreyas-portrait-color.webp" type="image/webp" />
                      <img
                        src="/images/shreyas-portrait-color.png"
                        alt=""
                        className="w-full h-full object-cover object-top"
                      />
                    </picture>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[13px] font-bold text-white truncate">cam.dotexe</div>
                    <div className="text-[10.5px] text-white/65 truncate">
                      {PROFILE.name} · Editor
                    </div>
                    <div className="flex items-center gap-3 mt-1 text-[10px] text-white/75">
                      <span><strong className="text-white">{PROFILE.stats.posts}</strong> posts</span>
                      <span><strong className="text-white">{PROFILE.stats.followers}</strong> followers</span>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={PROFILE.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-tactile rounded-lg bg-white text-[#111111] text-[11px] font-bold py-2 text-center"
                  >
                    Follow
                  </a>
                  <a
                    href={PROFILE.instagramDmUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-tactile rounded-lg border border-white/25 text-white text-[11px] font-bold py-2 text-center active:bg-white/15"
                  >
                    Message
                  </a>
                </div>
              </div>

              {/* Desktop exact collage with iPhone centered cleanly */}
              <div className="hidden lg:block relative h-[560px] w-full">
                {/* Top-left card: Little Things */}
                <div className="parallax-reel-b absolute left-0 top-[3%] w-[42%] aspect-[326/190] z-10">
                  <ReelCard
                    reel={littleThings}
                    isActive={hoveredCreative === littleThings.id}
                    onHover={setHoveredCreative}
                    onSelect={onSelectReel}
                    className="w-full h-full"
                    capClassName="pr-[22%]"
                  />
                </div>

                {/* Bottom-left card: Art of Not Knowing (Top Reel) */}
                <div className="parallax-reel-c absolute left-[2%] bottom-[2%] w-[36%] aspect-square z-20">
                  <ReelCard
                    reel={artOfNotKnowing}
                    isActive={hoveredCreative === artOfNotKnowing.id}
                    onHover={setHoveredCreative}
                    onSelect={onSelectReel}
                    className="w-full h-full"
                  />
                </div>

                {/* Back-right card: Random Frames (caption right-aligned clear of phone) */}
                <div className="parallax-reel-a absolute right-0 top-[6%] w-[44%] aspect-[356/200] z-10">
                  <ReelCard
                    reel={randomFrames}
                    isActive={hoveredCreative === randomFrames.id}
                    onHover={setHoveredCreative}
                    onSelect={onSelectReel}
                    className="w-full h-full"
                    capClassName="flex-row-reverse text-right pl-[34%]"
                  />
                </div>

                {/* Bottom-right card: New Reel — Shot on Nothing Phone (2) */}
                {nothingPhone && (
                  <div className="parallax-reel-b absolute right-0 bottom-[8%] w-[38%] aspect-video z-20">
                    <ReelCard
                      reel={nothingPhone}
                      isActive={hoveredCreative === nothingPhone.id}
                      onHover={setHoveredCreative}
                      onSelect={onSelectReel}
                      className="w-full h-full"
                      capClassName="flex-row-reverse text-right pl-[26%]"
                    />
                  </div>
                )}

                {/* Tape accents */}
                <div
                  className="scotch-tape w-[98px] h-[28px] -left-3 top-[9%] -rotate-[32deg] z-40"
                  aria-hidden="true"
                />
                <div
                  className="scotch-tape w-[88px] h-[26px] left-[28%] top-[44%] rotate-[14deg] z-40"
                  aria-hidden="true"
                />

                {/* Centered Interactive iPhone Mockup */}
                <div className="phone-float absolute left-1/2 -translate-x-1/2 top-[11%] w-[236px] xl:w-[252px] rounded-[34px] border-[4px] border-[#2e2e2e] bg-[#0e0e0e] shadow-[0_32px_72px_rgba(0,0,0,0.85)] overflow-hidden z-30 p-3 pt-5">
                  <div className="w-16 h-3 rounded-full bg-black border border-white/10 mx-auto mb-3" />
                  <div className="flex items-center justify-between text-[11px] font-bold text-white mb-3 px-0.5">
                    <span>←</span>
                    <span>cam.dotexe</span>
                    <span>···</span>
                  </div>
                  <div className="flex items-center gap-3 mb-2.5 px-0.5">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden border border-white/30 bg-[#1a1a1a] shrink-0">
                      <picture className="block w-full h-full">
                        <source srcSet="/images/shreyas-portrait.webp" type="image/webp" />
                        <img
                          src="/images/shreyas-portrait.png"
                          alt="cam.dotexe avatar"
                          className="w-full h-full object-cover object-top"
                        />
                      </picture>
                      <picture
                        className="chroma-reveal absolute inset-0 block w-full h-full"
                        aria-hidden="true"
                      >
                        <source srcSet="/images/shreyas-portrait-color.webp" type="image/webp" />
                        <img
                          src="/images/shreyas-portrait-color.png"
                          alt=""
                          className="w-full h-full object-cover object-top"
                        />
                      </picture>
                    </div>
                    <div className="grid grid-cols-3 gap-2 flex-1 text-center">
                      <div>
                        <div className="text-[12px] font-extrabold text-white leading-tight">
                          {PROFILE.stats.posts}
                        </div>
                        <div className="text-[8.5px] text-white/55">Posts</div>
                      </div>
                      <div>
                        <div className="text-[12px] font-extrabold text-white leading-tight">
                          {PROFILE.stats.followers}
                        </div>
                        <div className="text-[8.5px] text-white/55">Followers</div>
                      </div>
                      <div>
                        <div className="text-[12px] font-extrabold text-white leading-tight">
                          {PROFILE.stats.following}
                        </div>
                        <div className="text-[8.5px] text-white/55">Following</div>
                      </div>
                    </div>
                  </div>
                  <div className="text-[9.5px] leading-[1.4] text-white/80 px-0.5 mb-2.5">
                    <strong className="text-white block">Shreyas A Jain · Editor</strong>
                    Video &amp; photo editing · reels · frames
                    <br />
                    DaVinci Resolve · CapCut · VN · Pr · Ae
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 mb-2.5">
                    <a
                      href={PROFILE.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-tactile rounded-[6px] bg-white text-[#111] text-[9.5px] font-bold py-1.5 text-center"
                    >
                      Follow
                    </a>
                    <a
                      href={PROFILE.instagramDmUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-tactile rounded-[6px] border border-white/25 text-white text-[9.5px] font-bold py-1.5 text-center hover:bg-white/10"
                    >
                      Message
                    </a>
                  </div>
                  <div className="grid grid-cols-3 border-b border-white/12 mb-1.5 text-[9px] font-bold uppercase tracking-[0.08em]">
                    <button
                      type="button"
                      onClick={() => setPhoneTab('posts')}
                      className={`py-1.5 cursor-pointer transition-colors ${
                        phoneTab === 'posts'
                          ? 'text-white border-b-2 border-white'
                          : 'text-white/45 hover:text-white/75'
                      }`}
                    >
                      Posts
                    </button>
                    <button
                      type="button"
                      onClick={() => setPhoneTab('reels')}
                      className={`py-1.5 cursor-pointer transition-colors ${
                        phoneTab === 'reels'
                          ? 'text-white border-b-2 border-white'
                          : 'text-white/45 hover:text-white/75'
                      }`}
                    >
                      Reels
                    </button>
                    <span className="py-1.5 text-center text-white/30 select-none">Tagged</span>
                  </div>
                  <div className="grid grid-cols-3 gap-[2px] rounded-[4px] overflow-hidden">
                    {phoneItems.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onSelectReel(item)}
                        aria-label={`Open ${item.shortTitle}`}
                        className="phone-reel-thumb aspect-square overflow-hidden bg-[#1a1a1a] cursor-pointer group"
                      >
                        <picture>
                          <source srcSet={item.image} type="image/webp" />
                          <img
                            src={item.fallbackImage}
                            alt={item.shortTitle}
                            loading="lazy"
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                          />
                        </picture>
                      </button>
                    ))}
                  </div>
                  <div className="w-20 h-1 rounded-full bg-white/30 mx-auto mt-3" />
                </div>
              </div>
            </div>

            {/* Right Heading + Index Rows */}
            <div className="lg:col-span-5 order-1 lg:order-2">
              <h2 className="reveal-up font-display text-[clamp(3rem,6.5vw,5rem)] leading-[0.9] text-white mb-4">
                Creative
                <br />
                <span className="text-[#969696]">Cuts</span>
              </h2>
              <p className="reveal-up text-[14.5px] sm:text-[15.5px] leading-[1.65] text-[#bdbdbd] max-w-[440px] mb-8">
                Story-first reels blending candid street footage, relatable college-life writing,
                and serene sky frame compilations — crafted for organic retention and shareability
                on Instagram.
              </p>

              <div className="reveal-up border-t border-white/14 divide-y divide-white/14 mb-8">
                {creative.map((reel) => {
                  const isActive = hoveredCreative === reel.id
                  return (
                    <button
                      key={reel.id}
                      type="button"
                      onMouseEnter={() => setHoveredCreative(reel.id)}
                      onMouseLeave={() => setHoveredCreative(null)}
                      onClick={() => onSelectReel(reel)}
                      className={`btn-tactile w-full py-4 px-2 -mx-2 rounded-lg flex items-center justify-between gap-4 text-left cursor-pointer transition-colors ${
                        isActive ? 'bg-white/[0.06]' : 'hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="flex items-start gap-3.5 min-w-0">
                        <span className="font-tc text-[12px] text-white/50 pt-0.5 shrink-0">
                          {reel.index}
                        </span>
                        <div className="min-w-0">
                          <div className="text-[15px] font-bold text-white truncate flex items-center gap-2">
                            <span>{reel.title}</span>
                            {reel.isTop && (
                              <span className="text-[9px] font-extrabold tracking-[0.1em] uppercase px-1.5 py-0.5 rounded bg-[#eceae7] text-[#111111]">
                                Top
                              </span>
                            )}
                          </div>
                          <div className="text-[11px] tracking-[0.1em] uppercase text-[#9b9b9b] mt-0.5">
                            {reel.tag} · {reel.date}
                            {reel.likes !== undefined ? ` · ${reel.likes} Likes` : ''}
                          </div>
                        </div>
                      </div>
                      <span
                        className={`shrink-0 inline-flex items-center gap-1 rounded-full border px-3 py-1 text-[10px] font-bold tracking-[0.1em] uppercase transition-colors ${
                          isActive
                            ? 'bg-[#eceae7] text-[#111111] border-[#eceae7]'
                            : 'border-white/25 text-white/85'
                        }`}
                      >
                        Watch
                        <ArrowUpRight className="w-3 h-3" />
                      </span>
                    </button>
                  )
                })}
              </div>

              <a
                href={PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-tactile inline-flex items-center gap-2 rounded-full bg-[#eceae7] text-[#111111] hover:bg-white px-6 py-3 text-[12px] font-extrabold tracking-[0.14em] uppercase"
              >
                <span>View Full Feed {PROFILE.handle}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
