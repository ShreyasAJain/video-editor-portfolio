import React, { useCallback, useEffect, useRef, useState } from 'react'
import {
  Pause,
  Play,
  Plus,
  RotateCcw,
  SkipBack,
  SkipForward,
  Trash2,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react'

export type EditorTool =
  | 'select'
  | 'razor'
  | 'timeline'
  | 'keyframe'
  | 'type'
  | 'audio'
  | 'crop'
  | 'grade'

export type CropPreset = '16:9' | '9:16' | '2.39:1' | '1:1' | 'free'

export interface CropRect {
  x: number
  y: number
  width: number
  height: number
}

export interface CutLine {
  id: number
  y: number
  timecode: string
}

export interface KeyframePin {
  id: number
  xPct: number
  y: number
  label: string
  timecode: string
}

export interface TextNote {
  id: number
  xPct: number
  y: number
  text: string
  editing?: boolean
}

export interface TimelineBookmark {
  id: number
  fraction: number
  timecode: string
}

export interface ColorGradeState {
  preset: 'original' | 'noir' | 'warm' | 'cool' | 'fade'
  contrast: number
  brightness: number
  saturation: number
}

export const DEFAULT_GRADE: ColorGradeState = {
  preset: 'original',
  contrast: 100,
  brightness: 100,
  saturation: 0,
}

export function buildGradeFilter(grade: ColorGradeState): string {
  const isDefault =
    grade.preset === 'original' && grade.contrast === 100 && grade.brightness === 100
  if (isDefault) return 'none'

  const base = `contrast(${grade.contrast}%) brightness(${grade.brightness}%)`
  switch (grade.preset) {
    case 'noir':
      return `${base} grayscale(100%) contrast(125%)`
    case 'warm':
      return `${base} sepia(36%) saturate(118%)`
    case 'cool':
      return `${base} hue-rotate(175deg) saturate(55%) contrast(106%)`
    case 'fade':
      return `${base} contrast(86%) brightness(106%) saturate(80%)`
    default:
      return base
  }
}

function formatSec(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00'
  const m = Math.floor(seconds / 60)
  const s = Math.floor(seconds % 60)
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

function computePresetRect(preset: Exclude<CropPreset, 'free'>): CropRect {
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1280
  const vh = typeof window !== 'undefined' ? window.innerHeight : 720
  const isMobile = vw < 640
  const maxW = vw * (isMobile ? 0.88 : 0.82)
  const maxH = vh * (isMobile ? 0.52 : 0.68)

  let ratio = 16 / 9
  if (preset === '9:16') ratio = 9 / 16
  else if (preset === '2.39:1') ratio = 2.39
  else if (preset === '1:1') ratio = 1

  let width = maxW
  let height = width / ratio
  if (height > maxH) {
    height = maxH
    width = height * ratio
  }

  return {
    x: Math.round((vw - width) / 2),
    y: Math.round((vh - height) / 2 + 12),
    width: Math.round(width),
    height: Math.round(height),
  }
}

export const EDITOR_TOOLS: {
  id: EditorTool
  label: string
  hint: string
  svg: React.ReactNode
}[] = [
  {
    id: 'select',
    label: 'Select (V)',
    hint: 'Normal browsing mode',
    svg: <path d="M5 3l14 9-6 1.5L10 20 5 3z" />,
  },
  {
    id: 'razor',
    label: 'Razor Cut',
    hint: 'Click anywhere to slice a cut line',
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
    label: 'Sequence Player',
    hint: 'Auto-scroll timeline playback & markers',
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
    label: 'Keyframe Path',
    hint: 'Click to pin keyframes & play camera path',
    svg: <polygon points="12 3 21 12 12 21 3 12 12 3" />,
  },
  {
    id: 'type',
    label: 'Type',
    hint: 'Click anywhere to place editable text',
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
    hint: 'Play / mute background sound & waveform',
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
    hint: 'Drag to move & pull handles to resize',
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
    hint: 'Preview live LUT grades on the site',
    svg: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" stroke="none" />
      </>
    ),
  },
]

interface EditorAnnotationsProps {
  cuts: CutLine[]
  keyframes: KeyframePin[]
  activeKeyframeId: number | null
  textNotes: TextNote[]
  onRemoveCut: (id: number) => void
  onRemoveKeyframe: (id: number) => void
  onUpdateNote: (id: number, text: string, editing?: boolean) => void
  onRemoveNote: (id: number) => void
}

/** In-document placed overlays (scroll naturally with the page) */
export const EditorAnnotations: React.FC<EditorAnnotationsProps> = ({
  cuts,
  keyframes,
  activeKeyframeId,
  textNotes,
  onRemoveCut,
  onRemoveKeyframe,
  onUpdateNote,
  onRemoveNote,
}) => {
  const [docSize, setDocSize] = useState({ w: 1440, h: 4200 })

  useEffect(() => {
    if (keyframes.length < 2) return
    const update = () => {
      setDocSize({
        w: document.documentElement.clientWidth || window.innerWidth,
        h: document.documentElement.scrollHeight || 4200,
      })
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [keyframes.length])

  if (cuts.length === 0 && keyframes.length === 0 && textNotes.length === 0) return null

  return (
    <div className="pointer-events-none absolute inset-0 z-[45] overflow-hidden" data-editor-ui="true">
      {/* Dashed motion path connecting consecutive keyframes */}
      {keyframes.length >= 2 && (
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox={`0 0 ${docSize.w} ${docSize.h}`}
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <polyline
            fill="none"
            stroke="rgba(236,234,231,0.72)"
            strokeWidth="2"
            strokeDasharray="7 6"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={keyframes
              .map((kf) => `${((kf.xPct / 100) * docSize.w).toFixed(1)},${kf.y.toFixed(1)}`)
              .join(' ')}
          />
        </svg>
      )}

      {/* Razor cut lines */}
      {cuts.map((cut) => (
        <div
          key={cut.id}
          className="absolute inset-x-0 group pointer-events-auto"
          style={{ top: `${cut.y}px`, transform: 'translateY(-50%)' }}
        >
          <div className="nle-slice-mark w-full border-t-2 border-dashed border-white shadow-[0_1px_0_rgba(17,17,17,0.85)] origin-center" />
          <div className="absolute right-4 -top-3 flex items-center gap-1.5 rounded-full bg-[#111111]/92 border border-white/30 px-2.5 py-0.5 text-[9px] font-tc uppercase tracking-[0.08em] text-white shadow-lg">
            <span>CUT · {cut.timecode}</span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                onRemoveCut(cut.id)
              }}
              className="hover:text-white/60 cursor-pointer"
              aria-label="Remove cut line"
            >
              <X className="w-2.5 h-2.5" />
            </button>
          </div>
        </div>
      ))}

      {/* Keyframe diamond pins */}
      {keyframes.map((kf) => {
        const isCurrent = activeKeyframeId === kf.id
        return (
          <div
            key={kf.id}
            className="absolute pointer-events-auto group"
            style={{ left: `${kf.xPct}%`, top: `${kf.y}px` }}
          >
            {isCurrent && (
              <span
                className="absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full border-2 border-white animate-ping opacity-75 pointer-events-none"
                aria-hidden="true"
              />
            )}
            <div
              className={`nle-keyframe-marker w-5 h-5 border-2 shadow-[0_4px_16px_rgba(0,0,0,0.75)] transition-transform ${
                isCurrent
                  ? 'bg-white border-[#111111] scale-125'
                  : 'bg-[#eceae7] border-[#111111]'
              }`}
              title={`${kf.label} · ${kf.timecode}`}
            />
            <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#111111]/92 border border-white/25 px-2 py-0.5 text-[9px] font-tc text-white shadow-lg">
              <span>{kf.label}</span>
              <span className="text-white/50">{kf.timecode}</span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  onRemoveKeyframe(kf.id)
                }}
                className="hover:text-white/60 cursor-pointer"
                aria-label={`Remove ${kf.label}`}
              >
                <X className="w-2.5 h-2.5" />
              </button>
            </div>
          </div>
        )
      })}

      {/* Editable placed text overlays */}
      {textNotes.map((note) => (
        <EditableNote
          key={note.id}
          note={note}
          onUpdate={onUpdateNote}
          onRemove={onRemoveNote}
        />
      ))}
    </div>
  )
}

const EditableNote: React.FC<{
  note: TextNote
  onUpdate: (id: number, text: string, editing?: boolean) => void
  onRemove: (id: number) => void
}> = ({ note, onUpdate, onRemove }) => {
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (note.editing && inputRef.current) {
      inputRef.current.focus()
    }
  }, [note.editing])

  return (
    <div
      className="absolute pointer-events-auto group -translate-x-1/2 -translate-y-1/2"
      style={{ left: `${Math.min(88, Math.max(12, note.xPct))}%`, top: `${note.y}px` }}
      onClick={(e) => e.stopPropagation()}
    >
      {note.editing ? (
        <input
          ref={inputRef}
          type="text"
          value={note.text}
          placeholder="Type title..."
          onChange={(e) => onUpdate(note.id, e.target.value, true)}
          onBlur={() => {
            if (!note.text.trim()) {
              onRemove(note.id)
            } else {
              onUpdate(note.id, note.text.trim(), false)
            }
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.currentTarget.blur()
            } else if (e.key === 'Escape') {
              onRemove(note.id)
            }
          }}
          className="font-display text-2xl sm:text-3xl tracking-[0.04em] bg-[#111111]/92 text-white border border-white/60 rounded-lg px-3 py-1 outline-none shadow-2xl min-w-[170px] text-center"
        />
      ) : (
        <div
          onDoubleClick={() => onUpdate(note.id, note.text, true)}
          className="relative px-3.5 py-1 rounded-md bg-[#111111]/86 border border-white/25 text-white font-display text-2xl sm:text-3xl tracking-[0.04em] shadow-xl select-none cursor-text"
          title="Double-click to edit"
        >
          {note.text}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onRemove(note.id)
            }}
            aria-label="Delete text overlay"
            className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-[#eceae7] text-[#111111] flex items-center justify-center opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity shadow cursor-pointer"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      )}
    </div>
  )
}

type ResizeHandle = 'n' | 's' | 'e' | 'w' | 'nw' | 'ne' | 'sw' | 'se'

interface DragState {
  mode: 'move' | ResizeHandle
  startX: number
  startY: number
  startRect: CropRect
}

interface EditorWorkspaceChromeProps {
  activeTool: EditorTool
  onSelectTool: (tool: EditorTool) => void
  hasEdits: boolean
  onResetAll: () => void
  razorFlashKey: number
  cropActive: boolean
  cropPreset: CropPreset
  onCropPreset: (preset: CropPreset) => void
  onCloseCrop: () => void
  showThirds: boolean
  onToggleThirds: () => void
  audioActive: boolean
  onStopAudio: () => void
  grade: ColorGradeState
  onChangeGrade: (next: ColorGradeState) => void
  gradeOpen: boolean
  onCloseGrade: () => void
  // Sequence Player (Timeline tool)
  sequencePlaying: boolean
  onToggleSequence: () => void
  sequenceSpeed: number
  onChangeSpeed: (speed: number) => void
  onPrevSection: () => void
  onNextSection: () => void
  onDropMarker: () => void
  // Keyframe motion path
  keyframesCount: number
  keyframePlaying: boolean
  onToggleKeyframePlay: () => void
  onClearKeyframes: () => void
}

const BAR_COUNT = 28

/** Fixed viewport chrome & interactive editing tools (dormant/invisible on initial load) */
export const EditorWorkspaceChrome: React.FC<EditorWorkspaceChromeProps> = ({
  activeTool,
  onSelectTool,
  hasEdits,
  onResetAll,
  razorFlashKey,
  cropActive,
  cropPreset,
  onCropPreset,
  onCloseCrop,
  showThirds,
  onToggleThirds,
  audioActive,
  onStopAudio,
  grade,
  onChangeGrade,
  gradeOpen,
  onCloseGrade,
  sequencePlaying,
  onToggleSequence,
  sequenceSpeed,
  onChangeSpeed,
  onPrevSection,
  onNextSection,
  onDropMarker,
  keyframesCount,
  keyframePlaying,
  onToggleKeyframePlay,
  onClearKeyframes,
}) => {
  // ===== AUDIO STATE (plays /audio/track.mp3 ONLY when audioActive is true) =====
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const audioCtxRef = useRef<AudioContext | null>(null)
  const analyserRef = useRef<AnalyserNode | null>(null)
  const sourceConnectedRef = useRef(false)
  const barRefs = useRef<(HTMLSpanElement | null)[]>([])
  const rafRef = useRef<number | null>(null)
  const fadeRafRef = useRef<number | null>(null)
  const TARGET_VOLUME = 0.55

  const [muted, setMuted] = useState(false)
  const [audioPaused, setAudioPaused] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const [duration, setDuration] = useState(0)

  const fadeVolumeTo = useCallback(
    (target: number, durationMs: number, onDone?: () => void) => {
      const el = audioRef.current
      if (!el) return
      if (fadeRafRef.current !== null) {
        cancelAnimationFrame(fadeRafRef.current)
        fadeRafRef.current = null
      }
      const startVol = el.volume
      const startTime = performance.now()
      const step = (now: number) => {
        const t = Math.min(1, (now - startTime) / durationMs)
        // Smooth ease-in-out curve
        const eased = t * t * (3 - 2 * t)
        el.volume = Math.max(0, Math.min(1, startVol + (target - startVol) * eased))
        if (t < 1) {
          fadeRafRef.current = requestAnimationFrame(step)
        } else {
          fadeRafRef.current = null
          onDone?.()
        }
      }
      fadeRafRef.current = requestAnimationFrame(step)
    },
    []
  )

  // Start / stop real audio playback strictly when Audio tool is active with smooth fades
  useEffect(() => {
    const el = audioRef.current
    if (!el) return

    if (!audioActive) {
      if (!el.paused) {
        fadeVolumeTo(0, 600, () => {
          el.pause()
          el.currentTime = 0
        })
      } else {
        el.currentTime = 0
        el.volume = 0
      }
      setAudioPaused(false)
      setElapsed(0)
      return
    }

    // Connect Web Audio Analyser once for live reactive bars
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      if (AudioCtx && !sourceConnectedRef.current) {
        const ctx = new AudioCtx()
        const analyser = ctx.createAnalyser()
        analyser.fftSize = 64
        const source = ctx.createMediaElementSource(el)
        source.connect(analyser)
        analyser.connect(ctx.destination)
        audioCtxRef.current = ctx
        analyserRef.current = analyser
        sourceConnectedRef.current = true
      }
      if (audioCtxRef.current?.state === 'suspended') {
        audioCtxRef.current.resume().catch(() => {})
      }
    } catch {
      // Fall back gracefully to direct HTMLAudioElement playback
    }

    if (audioPaused) {
      fadeVolumeTo(0, 500, () => {
        el.pause()
      })
    } else if (muted) {
      fadeVolumeTo(0, 420, () => {
        el.muted = true
      })
    } else {
      el.muted = false
      if (el.paused) {
        el.volume = 0
        el.play()
          .then(() => {
            fadeVolumeTo(TARGET_VOLUME, 1800)
          })
          .catch(() => {
            setAudioPaused(true)
          })
      } else {
        fadeVolumeTo(TARGET_VOLUME, 700)
      }
    }
  }, [audioActive, audioPaused, muted, fadeVolumeTo])

  // Drive live waveform bar heights from real audio frequency bins
  useEffect(() => {
    if (!audioActive) {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current)
        rafRef.current = null
      }
      return
    }

    const data = new Uint8Array(32)
    let phase = 0

    const tick = () => {
      phase += 0.14
      const analyser = analyserRef.current
      const isLive = !audioPaused && !muted
      let hasSignal = false

      if (analyser && isLive) {
        analyser.getByteFrequencyData(data)
        hasSignal = data.some((v) => v > 4)
      }

      for (let i = 0; i < BAR_COUNT; i++) {
        const bar = barRefs.current[i]
        if (!bar) continue
        let level = 0.16
        if (isLive) {
          if (hasSignal) {
            const bin = Math.min(data.length - 1, Math.floor((i / BAR_COUNT) * 24))
            level = Math.max(0.16, Math.min(1, data[bin] / 225))
          } else {
            level = 0.25 + 0.55 * Math.abs(Math.sin(phase + i * 0.42))
          }
        }
        bar.style.transform = `scaleY(${level.toFixed(3)})`
        bar.style.opacity = isLive ? '0.92' : '0.32'
      }

      rafRef.current = requestAnimationFrame(tick)
    }

    rafRef.current = requestAnimationFrame(tick)
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current)
        rafRef.current = null
      }
    }
  }, [audioActive, audioPaused, muted])

  // Clean up AudioContext & fade raf on unmount
  useEffect(() => {
    return () => {
      if (fadeRafRef.current !== null) {
        cancelAnimationFrame(fadeRafRef.current)
      }
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {})
      }
    }
  }, [])

  // ===== INTERACTIVE DRAGGABLE & RESIZABLE CROP FRAME =====
  const [cropRect, setCropRect] = useState<CropRect>(() => computePresetRect('16:9'))
  const dragRef = useRef<DragState | null>(null)

  const handleSelectCropPreset = useCallback(
    (preset: CropPreset) => {
      onCropPreset(preset)
      if (preset !== 'free') {
        setCropRect(computePresetRect(preset))
      }
    },
    [onCropPreset]
  )

  // Re-initialize nicely when crop is turned on
  useEffect(() => {
    if (cropActive && cropPreset !== 'free') {
      setCropRect(computePresetRect(cropPreset))
    }
    // Only reset size when opening cropActive or switching preset
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cropActive])

  const startDrag = (mode: DragState['mode']) => (e: React.PointerEvent<HTMLElement>) => {
    e.stopPropagation()
    e.preventDefault()
    e.currentTarget.setPointerCapture(e.pointerId)
    dragRef.current = {
      mode,
      startX: e.clientX,
      startY: e.clientY,
      startRect: cropRect,
    }
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const drag = dragRef.current
    if (!drag) return
    e.stopPropagation()

    const dx = e.clientX - drag.startX
    const dy = e.clientY - drag.startY
    const vw = window.innerWidth
    const vh = window.innerHeight
    const minW = 90
    const minH = 64
    const s = drag.startRect

    if (drag.mode === 'move') {
      setCropRect({
        x: Math.max(-s.width + 60, Math.min(vw - 60, s.x + dx)),
        y: Math.max(0, Math.min(vh - 60, s.y + dy)),
        width: s.width,
        height: s.height,
      })
      return
    }

    let nextX = s.x
    let nextY = s.y
    let nextW = s.width
    let nextH = s.height

    if (drag.mode.includes('e')) {
      nextW = Math.max(minW, Math.min(vw - s.x, s.width + dx))
    }
    if (drag.mode.includes('s')) {
      nextH = Math.max(minH, Math.min(vh - s.y, s.height + dy))
    }
    if (drag.mode.includes('w')) {
      const clampedDx = Math.min(s.width - minW, Math.max(-s.x, dx))
      nextX = s.x + clampedDx
      nextW = s.width - clampedDx
    }
    if (drag.mode.includes('n')) {
      const clampedDy = Math.min(s.height - minH, Math.max(-s.y, dy))
      nextY = s.y + clampedDy
      nextH = s.height - clampedDy
    }

    if (cropPreset !== 'free') onCropPreset('free')
    setCropRect({ x: Math.round(nextX), y: Math.round(nextY), width: Math.round(nextW), height: Math.round(nextH) })
  }

  const endDrag = (e: React.PointerEvent<HTMLElement>) => {
    if (!dragRef.current) return
    e.stopPropagation()
    try {
      e.currentTarget.releasePointerCapture(e.pointerId)
    } catch {
      // Ignore if pointer already released
    }
    dragRef.current = null
  }

  const showFloatingDock = activeTool !== 'select' || hasEdits
  const currentMeta = EDITOR_TOOLS.find((t) => t.id === activeTool)

  // Stack bottom utility bars cleanly without overlapping each other
  const showTimelineBar = activeTool === 'timeline' || sequencePlaying
  const showKeyframeBar = keyframesCount > 0 && (activeTool === 'keyframe' || keyframePlaying)
  const audioBottomPx = 66
  const timelineBottomPx = audioActive ? 124 : 66
  const keyframeBottomPx = 66 + (audioActive ? 58 : 0) + (showTimelineBar ? 54 : 0)

  const liveRatio =
    cropRect.height > 0 ? (cropRect.width / cropRect.height).toFixed(2) : '1.00'

  return (
    <div data-editor-ui="true">
      {/* Anonymous background audio track (never downloaded or played until Audio tool is clicked) */}
      <audio
        ref={audioRef}
        src="/audio/track.mp3"
        loop
        preload="none"
        onTimeUpdate={(e) => setElapsed(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
      />

      {/* Razor-cut interactive shutter flash */}
      {razorFlashKey > 0 && (
        <div
          key={razorFlashKey}
          className="razor-line-active pointer-events-none fixed inset-x-0 top-1/2 -translate-y-1/2 h-[2px] bg-white shadow-[0_0_24px_rgba(255,255,255,0.95)] z-[85] origin-center"
          aria-hidden="true"
        />
      )}

      {/* Draggable & Freely Resizable Crop Frame Guide */}
      {cropActive && (
        <div className="pointer-events-none fixed inset-0 z-[55]" aria-label="Resizable crop guide">
          <div
            onPointerDown={startDrag('move')}
            onPointerMove={handlePointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            className="pointer-events-auto absolute border border-white/80 shadow-[0_0_0_9999px_rgba(0,0,0,0.46)] cursor-move touch-none select-none"
            style={{
              left: `${cropRect.x}px`,
              top: `${cropRect.y}px`,
              width: `${cropRect.width}px`,
              height: `${cropRect.height}px`,
            }}
          >
            {/* Rule of thirds grid */}
            {showThirds && (
              <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 opacity-35 pointer-events-none">
                <span className="border-r border-b border-white/70" />
                <span className="border-r border-b border-white/70" />
                <span className="border-b border-white/70" />
                <span className="border-r border-b border-white/70" />
                <span className="border-r border-b border-white/70" />
                <span className="border-b border-white/70" />
                <span className="border-r border-white/70" />
                <span className="border-r border-white/70" />
                <span />
              </div>
            )}

            {/* Live dimensions & ratio readout */}
            <span className="pointer-events-none absolute top-2.5 left-3 font-tc text-[10px] tracking-[0.1em] text-white/90 bg-black/65 px-2 py-0.5 rounded whitespace-nowrap">
              {cropRect.width} × {cropRect.height} · {cropPreset === 'free' ? `${liveRatio}:1` : cropPreset}
            </span>

            {/* Corner Resize Handles (NW, NE, SW, SE) */}
            <span
              onPointerDown={startDrag('nw')}
              onPointerMove={handlePointerMove}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
              className="absolute -top-[4px] -left-[4px] w-7 h-7 border-t-[4px] border-l-[4px] border-white cursor-nwse-resize"
            />
            <span
              onPointerDown={startDrag('ne')}
              onPointerMove={handlePointerMove}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
              className="absolute -top-[4px] -right-[4px] w-7 h-7 border-t-[4px] border-r-[4px] border-white cursor-nesw-resize"
            />
            <span
              onPointerDown={startDrag('sw')}
              onPointerMove={handlePointerMove}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
              className="absolute -bottom-[4px] -left-[4px] w-7 h-7 border-b-[4px] border-l-[4px] border-white cursor-nesw-resize"
            />
            <span
              onPointerDown={startDrag('se')}
              onPointerMove={handlePointerMove}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
              className="absolute -bottom-[4px] -right-[4px] w-7 h-7 border-b-[4px] border-r-[4px] border-white cursor-nwse-resize"
            />

            {/* Edge Resize Handles (N, S, E, W) */}
            <span
              onPointerDown={startDrag('n')}
              onPointerMove={handlePointerMove}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
              className="absolute -top-[5px] left-1/2 -translate-x-1/2 w-12 h-2.5 rounded-full bg-white/90 cursor-ns-resize shadow"
            />
            <span
              onPointerDown={startDrag('s')}
              onPointerMove={handlePointerMove}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
              className="absolute -bottom-[5px] left-1/2 -translate-x-1/2 w-12 h-2.5 rounded-full bg-white/90 cursor-ns-resize shadow"
            />
            <span
              onPointerDown={startDrag('w')}
              onPointerMove={handlePointerMove}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
              className="absolute top-1/2 -left-[5px] -translate-y-1/2 w-2.5 h-12 rounded-full bg-white/90 cursor-ew-resize shadow"
            />
            <span
              onPointerDown={startDrag('e')}
              onPointerMove={handlePointerMove}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
              className="absolute top-1/2 -right-[5px] -translate-y-1/2 w-2.5 h-12 rounded-full bg-white/90 cursor-ew-resize shadow"
            />
          </div>
        </div>
      )}

      {/* Real Audio Wave Visualizer Bar (no song name or artist shown anywhere) */}
      {audioActive && (
        <div
          className="fixed left-1/2 -translate-x-1/2 z-[62] w-[min(92vw,520px)] rounded-xl bg-[#0e0e0e]/94 border border-white/18 backdrop-blur-md shadow-[0_14px_38px_rgba(0,0,0,0.68)] px-3.5 py-2.5 flex items-center gap-2.5"
          style={{ bottom: `${audioBottomPx}px` }}
        >
          <button
            type="button"
            onClick={() => setAudioPaused((p) => !p)}
            aria-label={audioPaused ? 'Play audio' : 'Pause audio'}
            className="btn-tactile w-7 h-7 rounded-full bg-[#eceae7] text-[#111111] flex items-center justify-center cursor-pointer shrink-0"
          >
            {audioPaused ? (
              <Play className="w-3 h-3 fill-current ml-[1px]" />
            ) : (
              <Pause className="w-3 h-3 fill-current" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            aria-label={muted ? 'Unmute audio' : 'Mute audio'}
            className="btn-tactile w-7 h-7 rounded-full border border-white/25 flex items-center justify-center text-white hover:bg-white/12 cursor-pointer shrink-0"
          >
            {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
          </button>
          <div className="flex-1 flex items-end justify-between gap-[3px] h-7 overflow-hidden px-1">
            {Array.from({ length: BAR_COUNT }).map((_, i) => (
              <span
                key={i}
                ref={(el) => {
                  barRefs.current[i] = el
                }}
                className="w-[3px] h-full rounded-full bg-[#eceae7] origin-bottom transition-opacity duration-200"
                style={{ transform: 'scaleY(0.22)' }}
              />
            ))}
          </div>
          <span className="font-tc text-[10px] text-white/65 shrink-0 hidden sm:inline">
            {formatSec(elapsed)} / {duration ? formatSec(duration) : '--:--'}
          </span>
          <button
            type="button"
            onClick={onStopAudio}
            aria-label="Close audio bar"
            className="btn-tactile p-1 rounded-full text-white/65 hover:text-white cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Upgraded Timeline Tool: Sequence Auto-Scroll Playback Bar */}
      {showTimelineBar && (
        <div
          className="fixed left-1/2 -translate-x-1/2 z-[62] flex items-center gap-1 sm:gap-1.5 rounded-full bg-[#0e0e0e]/94 border border-white/20 backdrop-blur-md shadow-[0_14px_38px_rgba(0,0,0,0.68)] px-2.5 sm:px-3 py-1.5 max-w-[calc(100vw-1rem)] overflow-x-auto whitespace-nowrap"
          style={{ bottom: `${timelineBottomPx}px` }}
        >
          <button
            type="button"
            onClick={onPrevSection}
            title="Previous section"
            aria-label="Previous section"
            className="btn-tactile w-7 h-7 rounded-full border border-white/15 flex items-center justify-center text-white/85 hover:bg-white/12 cursor-pointer"
          >
            <SkipBack className="w-3 h-3" />
          </button>
          <button
            type="button"
            onClick={onToggleSequence}
            title={sequencePlaying ? 'Pause sequence playback' : 'Play sequence auto-scroll'}
            aria-label={sequencePlaying ? 'Pause sequence' : 'Play sequence'}
            className="btn-tactile px-3 h-7 rounded-full bg-[#eceae7] text-[#111111] flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.08em] cursor-pointer"
          >
            {sequencePlaying ? (
              <>
                <Pause className="w-3 h-3 fill-current" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="w-3 h-3 fill-current" />
                <span>Play</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={onNextSection}
            title="Next section"
            aria-label="Next section"
            className="btn-tactile w-7 h-7 rounded-full border border-white/15 flex items-center justify-center text-white/85 hover:bg-white/12 cursor-pointer"
          >
            <SkipForward className="w-3 h-3" />
          </button>
          <div className="h-4 w-px bg-white/15 mx-0.5" />
          {[0.5, 1, 2].map((spd) => (
            <button
              key={spd}
              type="button"
              onClick={() => onChangeSpeed(spd)}
              className={`btn-tactile px-2 py-0.5 rounded-full font-tc text-[10px] cursor-pointer ${
                sequenceSpeed === spd
                  ? 'bg-white/20 text-white font-bold'
                  : 'text-white/55 hover:text-white'
              }`}
            >
              {spd}×
            </button>
          ))}
          <div className="h-4 w-px bg-white/15 mx-0.5" />
          <button
            type="button"
            onClick={onDropMarker}
            title="Drop marker at current position"
            className="btn-tactile inline-flex items-center gap-1 rounded-full border border-white/25 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.06em] text-white hover:bg-white hover:text-[#111111] cursor-pointer"
          >
            <Plus className="w-2.5 h-2.5" />
            <span>Marker</span>
          </button>
        </div>
      )}

      {/* Upgraded Keyframe Tool: Motion Path Playback Controls */}
      {showKeyframeBar && (
        <div
          className="fixed left-1/2 -translate-x-1/2 z-[62] flex items-center gap-2 rounded-full bg-[#0e0e0e]/94 border border-white/20 backdrop-blur-md shadow-[0_14px_38px_rgba(0,0,0,0.68)] px-3 py-1.5"
          style={{ bottom: `${keyframeBottomPx}px` }}
        >
          <span className="font-tc text-[10px] text-white/65 pl-1">
            {keyframesCount} KF
          </span>
          <button
            type="button"
            onClick={onToggleKeyframePlay}
            className="btn-tactile px-3 h-7 rounded-full bg-[#eceae7] text-[#111111] flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.08em] cursor-pointer"
          >
            {keyframePlaying ? (
              <>
                <Pause className="w-3 h-3 fill-current" />
                <span>Stop Path</span>
              </>
            ) : (
              <>
                <Play className="w-3 h-3 fill-current" />
                <span>Play Path</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={onClearKeyframes}
            aria-label="Clear keyframes"
            title="Clear all keyframes"
            className="btn-tactile w-7 h-7 rounded-full border border-white/20 flex items-center justify-center text-white/75 hover:bg-white/12 cursor-pointer"
          >
            <Trash2 className="w-3 h-3" />
          </button>
        </div>
      )}

      {/* Color Grade live LUT panel (centered on mobile, docked bottom-right on desktop) */}
      {gradeOpen && (
        <div className="fixed bottom-[68px] left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:right-6 z-[64] w-[min(276px,calc(100vw-1.5rem))] rounded-xl bg-[#0f0f0f]/94 border border-white/20 backdrop-blur-md shadow-[0_20px_50px_rgba(0,0,0,0.78)] p-4 text-white">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-bold tracking-[0.14em] uppercase">Color Grade</span>
            <button
              type="button"
              onClick={onCloseGrade}
              aria-label="Close color grade panel"
              className="btn-tactile p-1 rounded-full text-white/65 hover:text-white cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="grid grid-cols-3 gap-1.5 mb-3.5">
            {(['original', 'noir', 'warm', 'cool', 'fade'] as const).map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => onChangeGrade({ ...grade, preset })}
                className={`btn-tactile rounded-md py-1.5 px-2 text-[10px] font-bold uppercase tracking-[0.06em] border cursor-pointer ${
                  grade.preset === preset
                    ? 'bg-[#eceae7] text-[#111111] border-[#eceae7]'
                    : 'border-white/15 text-white/75 hover:bg-white/10'
                }`}
              >
                {preset}
              </button>
            ))}
            <button
              type="button"
              onClick={() => onChangeGrade(DEFAULT_GRADE)}
              className="btn-tactile rounded-md py-1.5 px-2 text-[10px] font-bold uppercase tracking-[0.06em] border border-white/15 text-white/55 hover:text-white hover:bg-white/10 cursor-pointer"
            >
              Reset
            </button>
          </div>
          <div className="space-y-2.5 text-[10px] font-tc">
            <label className="block">
              <div className="flex justify-between text-white/65 mb-1">
                <span>CONTRAST</span>
                <span>{grade.contrast}%</span>
              </div>
              <input
                type="range"
                min={70}
                max={150}
                value={grade.contrast}
                onChange={(e) => onChangeGrade({ ...grade, contrast: Number(e.target.value) })}
                className="w-full accent-[#eceae7] cursor-pointer"
              />
            </label>
            <label className="block">
              <div className="flex justify-between text-white/65 mb-1">
                <span>EXPOSURE</span>
                <span>{grade.brightness}%</span>
              </div>
              <input
                type="range"
                min={70}
                max={135}
                value={grade.brightness}
                onChange={(e) => onChangeGrade({ ...grade, brightness: Number(e.target.value) })}
                className="w-full accent-[#eceae7] cursor-pointer"
              />
            </label>
            <label className="block pt-1 border-t border-white/10">
              <div className="flex justify-between text-white/65 mb-1">
                <span>SATURATION</span>
                <span>{grade.saturation}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={grade.saturation}
                onChange={(e) => onChangeGrade({ ...grade, saturation: Number(e.target.value) })}
                className="w-full accent-[#eceae7] cursor-pointer"
              />
            </label>
          </div>
        </div>
      )}

      {/* Crop preset quick strip when crop is active */}
      {cropActive && (
        <div className="fixed top-[116px] left-1/2 -translate-x-1/2 z-[64] flex flex-wrap justify-center items-center gap-1 rounded-2xl sm:rounded-full bg-[#0f0f0f]/94 border border-white/20 backdrop-blur-md px-2 py-1 shadow-xl max-w-[calc(100vw-1rem)]">
          {(['16:9', '9:16', '2.39:1', '1:1', 'free'] as CropPreset[]).map((ratio) => (
            <button
              key={ratio}
              type="button"
              onClick={() => handleSelectCropPreset(ratio)}
              className={`btn-tactile px-2.5 py-1 rounded-full text-[10px] font-tc uppercase cursor-pointer ${
                cropPreset === ratio
                  ? 'bg-[#eceae7] text-[#111111] font-bold'
                  : 'text-white/70 hover:text-white hover:bg-white/10'
              }`}
            >
              {ratio}
            </button>
          ))}
          <button
            type="button"
            onClick={onToggleThirds}
            className={`btn-tactile px-2.5 py-1 rounded-full text-[10px] font-tc cursor-pointer ${
              showThirds ? 'bg-white/20 text-white' : 'text-white/55 hover:text-white'
            }`}
          >
            3×3
          </button>
          <button
            type="button"
            onClick={onCloseCrop}
            aria-label="Hide crop guide"
            className="btn-tactile p-1 rounded-full text-white/65 hover:text-white cursor-pointer"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      )}

      {/* Sleek floating active-tool bar (ONLY visible once user activates a tool or makes edits) */}
      {showFloatingDock && (
        <div
          className="fixed top-[64px] left-1/2 -translate-x-1/2 z-[65] flex items-center gap-0.5 sm:gap-1 rounded-full bg-[#0f0f0f]/92 border border-white/20 backdrop-blur-md shadow-[0_14px_38px_rgba(0,0,0,0.7)] px-1.5 sm:px-2 py-1.5 max-w-[calc(100vw-0.75rem)] overflow-x-auto"
          role="toolbar"
          aria-label="Active editor toolbar"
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
                onClick={() => onSelectTool(tool.id)}
                className={`btn-tactile w-7 h-7 rounded-full flex items-center justify-center cursor-pointer shrink-0 ${
                  isSelected
                    ? 'bg-[#eceae7] text-[#111111]'
                    : 'text-white/70 hover:text-white hover:bg-white/12'
                }`}
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-3.5 h-3.5"
                  stroke="currentColor"
                  fill="none"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {tool.svg}
                </svg>
              </button>
            )
          })}

          {currentMeta && activeTool !== 'select' && (
            <span className="hidden md:inline-block px-2 text-[10px] font-tc text-white/65 whitespace-nowrap border-l border-white/15 ml-1">
              {currentMeta.hint}
            </span>
          )}

          {hasEdits && (
            <button
              type="button"
              onClick={onResetAll}
              title="Clear all edits"
              className="btn-tactile ml-1 inline-flex items-center gap-1 rounded-full border border-white/25 px-2.5 py-1 text-[9.5px] font-bold uppercase tracking-[0.08em] text-white/85 hover:bg-white hover:text-[#111111] cursor-pointer shrink-0"
            >
              <RotateCcw className="w-2.5 h-2.5" />
              <span className="hidden sm:inline">Reset</span>
            </button>
          )}
        </div>
      )}
    </div>
  )
}
