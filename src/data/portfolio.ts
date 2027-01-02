export interface ReelItem {
  id: string
  index: string
  shortTitle: string
  title: string
  subtitle: string
  category: 'cinematic' | 'creative'
  tag: string
  format: string
  aspect: string
  date: string
  likes?: number
  isTop?: boolean
  image: string
  fallbackImage: string
  url: string
  notes: string
  craftTags: string[]
  software: string[]
}

export interface ExperienceItem {
  period: string
  org: string
  role: string
  summary: string
  highlights: string[]
}

export interface ToolItem {
  abbr: string
  logo?: 'davinci' | 'capcut'
  name: string
  level: string
  tier: 'primary' | 'basics' | 'mobile'
  desc: string
  details: string
}

export const PROFILE = {
  name: 'Shreyas A Jain',
  handle: '@cam.dotexe',
  instagramUrl: 'https://www.instagram.com/cam.dotexe/',
  instagramDmUrl: 'https://ig.me/m/cam.dotexe',
  linkedinUrl: 'https://www.linkedin.com/in/shreyas-jain-9a53002ab',
  githubUrl: 'https://github.com/ShreyasAJain',
  portfolioUrl: 'https://cam-dotexe.vercel.app/',
  phoneDisplay: '+91-8618029809',
  phoneHref: 'tel:+918618029809',
  email: 'shreyasajain415@gmail.com',
  location: 'Tumakuru, India',
  year: '2026',
  role: 'Editor & Visual Storyteller',
  headlineSub: 'Video Editing, Photo Editing, Cinematic Reels & Visual Storytelling',
  bio: 'I craft mood-driven reels, visual essays, photo edits, and clean short-form cuts that turn everyday frames into stories worth rewatching. Working across DaVinci Resolve, CapCut, and VN alongside foundational skills in Premiere Pro and After Effects, I focus on pacing, color, retouching, and atmosphere from raw capture to final export.',
  stats: {
    posts: '53',
    followers: '49',
    following: '1',
  },
  downloads: {
    atsResume: '/downloads/Shreyas_A_Jain_Video_Editor_ATS_Resume.pdf',
    portfolioPdf: '/downloads/Shreyas_A_Jain_Video_Editor_Portfolio.pdf',
  },
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: '2025 – Present',
    org: '@cam.dotexe · Instagram',
    role: 'Independent Reel Creator & Editor',
    summary:
      '53+ published cinematic reels, travel edits, visual essays & monochrome frame studies.',
    highlights: [
      'Shot, edited, color-graded, and published 53+ visual posts across travel, automotive, and candid street storytelling.',
      'Built a cohesive B&W and warm film identity with bold display title overlays and music-synced pacing.',
      'Delivered 9:16 vertical cuts and rotated 16:9 widescreen cinema reels crafted for retention and shares.',
    ],
  },
  {
    period: 'Club Contributor',
    org: 'Ad-lib Arts Club',
    role: 'Photography & Cinematography Member',
    summary: 'Event coverage, short-film shooting & post-production editing.',
    highlights: [
      'Contributed to live campus event coverage, short film production, and handheld cinematography.',
      'Collaborated with fellow creators on framing, shot sequencing, and post-production workflows.',
    ],
  },
  {
    period: 'Cultural Fest',
    org: 'Halcyon Fest',
    role: 'Event Volunteer',
    summary: 'Supported creative coordination and on-ground coverage across college cultural events.',
    highlights: [
      'Assisted organizing teams with multi-event scheduling and on-ground cultural fest coverage.',
    ],
  },
]

export const EDITING_TYPES = [
  'Cinematic Storytelling Reels',
  'Photo Editing & Retouching',
  'Short-Form Social Edits',
  'Music & Mood-Synced Cuts',
  'Automotive & Ride Edits',
  'Relatable & Visual Essays',
  'Event Coverage & Short Films',
]

export const CORE_CRAFT = [
  'Pacing, Rhythm & Speed Ramps',
  'Color Grading, Toning & B&W Mood',
  'Typography & Title Overlays',
  'Frame Composition & Shooting',
]

export const TOOLS: ToolItem[] = [
  {
    abbr: 'DR',
    logo: 'davinci',
    name: 'DaVinci Resolve',
    level: 'Primary',
    tier: 'primary',
    desc: 'Color grading, timeline editing, audio sync & finishing.',
    details: 'Node-based B&W & warm film looks, clean timeline assembly, beat-locked audio sync, and master social exports.',
  },
  {
    abbr: 'Pr',
    name: 'Premiere Pro',
    level: 'Basics',
    tier: 'basics',
    desc: 'Timeline cutting, transitions, audio sync & exports.',
    details: 'Foundational multi-track editing, sequence pacing, crisp cuts, audio leveling, and aspect-ratio export workflows.',
  },
  {
    abbr: 'Ae',
    name: 'After Effects',
    level: 'Basics',
    tier: 'basics',
    desc: 'Simple keyframes, text reveals & basic motion polish.',
    details: 'Clean kinetic title reveals, keyframe easing, layered text overlays, and subtle motion finishing for reels.',
  },
  {
    abbr: 'Cc',
    logo: 'capcut',
    name: 'CapCut',
    level: 'Mobile',
    tier: 'mobile',
    desc: 'Fast reel pacing, beat-cuts, captions & speed ramps.',
    details: 'Rapid trend-ready turnarounds, velocity curves, sync cuts straight to audio markers, and crisp on-screen captions.',
  },
  {
    abbr: 'VN',
    name: 'VN Editor',
    level: 'Mobile',
    tier: 'mobile',
    desc: 'Multi-layer mobile edits, LUTs & smooth transitions.',
    details: 'On-the-go multi-layer compositing, custom LUT color grades, frame-accurate trims, and seamless motion transitions.',
  },
]

export const APPROACH_ITEMS = [
  {
    title: 'Story & Mood First',
    body: 'I shape every cut around the feeling of the footage—pairing framing, light, and minimal typography so even a 15-second reel feels intentional.',
  },
  {
    title: 'Audio-Driven Pacing',
    body: 'Transitions, pauses, and kinetic titles lock cleanly to music beats and natural rhythm instead of relying on loud effects.',
  },
  {
    title: 'Mobile-to-Desktop Agility',
    body: 'Rapid turnarounds on CapCut & VN for trend-ready reels, paired with DaVinci Resolve, Premiere Pro & After Effects basics for grading and layered cuts.',
  },
]

export const WORKFLOW_STEPS = [
  { code: '01', label: 'Shoot', desc: 'Intentional framing & natural light' },
  { code: '02', label: 'Cut', desc: 'Story arc & rhythm assembly' },
  { code: '03', label: 'Grade', desc: 'B&W mood & tonal consistency' },
  { code: '04', label: 'Sound Sync', desc: 'Beat-locked pacing & final polish' },
]

export const REELS: ReelItem[] = [
  {
    id: 'mahabaleshwar',
    index: '01',
    shortTitle: 'MAHABALESHWAR',
    title: 'Mahabaleshwar — Through My Lens',
    subtitle: 'Travel & Kinetic Type',
    category: 'cinematic',
    tag: 'Travel • Kinetic Title',
    format: 'Rotated 16:9 Cinema',
    aspect: '16/9',
    date: 'Nov 2026',
    likes: 64,
    image: '/images/reel-mahabaleshwar.webp',
    fallbackImage: '/images/reel-mahabaleshwar.jpg',
    url: 'https://www.instagram.com/reel/DgXjA74uskh/',
    notes:
      'Travel cinematography framed through a rear-view mirror reflection, anchored by stacked ultra-condensed kinetic title typography and punchy monochrome contrast.',
    craftTags: ['Mirror Framing', 'Kinetic Title', 'Monochrome Grade'],
    software: ['DaVinci Resolve', 'CapCut'],
  },
  {
    id: 'landslide',
    index: '02',
    shortTitle: 'LANDSLIDE',
    title: "Landslide — You'll Get Over It",
    subtitle: 'Atmospheric Music Sync',
    category: 'cinematic',
    tag: 'Mood • Music Sync',
    format: '16:9 Widescreen',
    aspect: '16/9',
    date: 'Aug 2026',
    likes: 25,
    image: '/images/reel-landslide.webp',
    fallbackImage: '/images/reel-landslide.jpg',
    url: 'https://www.instagram.com/reel/DcbjWvROPD4/',
    notes:
      'Golden-hour architectural silhouettes cut to an emotional track progression. Split display lettering lets the backlit horizon breathe directly behind the type.',
    craftTags: ['Silhouette', 'Music Sync', 'Minimal Type'],
    software: ['DaVinci Resolve', 'VN Editor'],
  },
  {
    id: 'dominar',
    index: '03',
    shortTitle: 'DOMINAR',
    title: 'Big Boy Toy — Dominar Ride',
    subtitle: 'Automotive Edit',
    category: 'cinematic',
    tag: 'Automotive • Adrenaline Cut',
    format: '9:16 Vertical',
    aspect: '9/16',
    date: 'Jul 2026',
    likes: 30,
    image: '/images/reel-dominar.webp',
    fallbackImage: '/images/reel-dominar.jpg',
    url: 'https://www.instagram.com/reel/Da5zTcLOAJT/',
    notes:
      'High-energy automotive ride edit built from dynamic low-angle wheel and tail-light frames, ramped speed curves, and sharp percussive beat-cuts.',
    craftTags: ['Speed Ramps', 'Low-Angle Cuts', 'Beat Sync'],
    software: ['CapCut', 'DaVinci Resolve'],
  },
  {
    id: 'little-things',
    index: '04',
    shortTitle: 'LITTLE THINGS',
    title: 'The Peace of Not Knowing',
    subtitle: 'Candid Visual Essay',
    category: 'creative',
    tag: 'Storytelling • Candid',
    format: '16:9 Essay Frame',
    aspect: '16/9',
    date: 'Oct 2026',
    likes: 44,
    image: '/images/reel-peace.webp',
    fallbackImage: '/images/reel-peace.jpg',
    url: 'https://www.instagram.com/reel/DeEv5EOMH6c/',
    notes:
      'A quiet street-life observation paired with handwritten script captions. Natural framing foregrounds the child amidst everyday movement.',
    craftTags: ['Street Essay', 'Script Captions', 'Pacing'],
    software: ['VN Editor', 'DaVinci Resolve'],
  },
  {
    id: 'random-frames',
    index: '05',
    shortTitle: 'RANDOM FRAMES',
    title: 'Random Frames From My Gallery',
    subtitle: 'Visual Montage',
    category: 'creative',
    tag: 'Visual Montage • Sky Study',
    format: '16:9 Montage',
    aspect: '16/9',
    date: 'May 2026',
    likes: 19,
    image: '/images/reel-random-frames.webp',
    fallbackImage: '/images/reel-random-frames.jpg',
    url: 'https://www.instagram.com/reel/DYNJRyVu8VI/',
    notes:
      'Atmospheric sky and rooftop silhouette compilation combining airy serif-script flanking text with translucent condensed centerpiece typography.',
    craftTags: ['Montage', 'Editorial Type', 'Sky Grade'],
    software: ['CapCut', 'After Effects'],
  },
  {
    id: 'art-of-not-knowing',
    index: '06',
    shortTitle: 'ART OF NOT KNOWING',
    title: 'The Art of Not Knowing',
    subtitle: 'Relatable Essay · Top Reel',
    category: 'creative',
    tag: 'Relatable Essay • Top Reel',
    format: '1:1 Square Feed',
    aspect: '1/1',
    date: 'Nov 2025',
    likes: 109,
    isTop: true,
    image: '/images/reel-art-of-not-knowing.webp',
    fallbackImage: '/images/reel-art-of-not-knowing.jpg',
    url: 'https://www.instagram.com/reel/DRfBi2vksdI/',
    notes:
      'Most-liked reel on @cam.dotexe (109 likes). Relatable college-life writing ("assignments, midsem, endsem, or life.") contrasted against a calm candid monochrome scene.',
    craftTags: ['Split Typography', 'Relatable Hook', 'Top Performer'],
    software: ['CapCut', 'DaVinci Resolve'],
  },
  {
    id: 'nothing-phone-2',
    index: '07',
    shortTitle: 'NOTHING PHONE (2)',
    title: 'Shot on Nothing Phone (2) — Monsoon',
    subtitle: 'Monsoon Fast-Cut Edit',
    category: 'creative',
    tag: 'Monsoon • Fast Cuts',
    format: 'Rotated 16:9 Cinema',
    aspect: '16/9',
    date: 'Dec 2026',
    likes: 63,
    image: '/images/reel-nothing-phone.webp',
    fallbackImage: '/images/reel-nothing-phone.jpg',
    url: 'https://www.instagram.com/reel/Dhho7ksOBk2/',
    notes:
      'Cinematic widescreen edit shot on Nothing Phone (2) pairing a minimal cobalt-blue sky light-pole silhouette with dot-matrix typography and rhythm-driven cuts.',
    craftTags: ['Dot-Matrix Type', 'Minimal Framing', 'Fast Cuts'],
    software: ['DaVinci Resolve', 'CapCut'],
  },
]

export const TIMELINE_MARKERS = [
  { id: 'cover', code: '01', label: 'COVER' },
  { id: 'about', code: '02', label: 'ABOUT' },
  { id: 'craft', code: '03', label: 'CRAFT' },
  { id: 'reels', code: '04', label: 'REELS' },
  { id: 'cuts', code: '05', label: 'CUTS' },
  { id: 'contact', code: '06', label: 'CONTACT' },
]

export const SERVICES_LIST = [
  'Cinematic Reels',
  'Photo Editing',
  'Short-Form Edits',
  'Color Grading',
  'Mobile Editing',
  'Visual Storytelling',
]
