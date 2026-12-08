/* ============================================================
   FIREBLAZE — BRAND CONSTANTS
   Every value here is derived from the supplied Fireblaze logo
   and the palette specified in the project brief.
   ============================================================ */

export const BRAND = {
  name: 'Fireblaze',
  wordmark: 'FIREBLAZE',
  tagline: 'Ignite the Future',
  promise: "Don't Just Learn. Ignite Your Potential.",
  support:
    'Build real skills. Solve real problems. Connect with ambitious minds. Shape your future with technology.',
} as const

export const COLORS = {
  blaze: '#FF791F',
  ember: '#FF4500',
  crystal: '#FFC28A',
  obsidian: '#09090B',
  surface: '#18181D',
  surface2: '#222228',
  platinum: '#F8F9FC',
} as const

/* ------------------------------------------------------------
   The five-block "F" geometry.
   Coordinates live in a 0–100 space so the mark scales freely
   and can be re-used across SVG and extruded 3D meshes.
   ------------------------------------------------------------ */
export type LogoBlock = {
  id: string
  /** SVG rect */
  x: number
  y: number
  w: number
  h: number
  /** Depth + resting Z for the 3D extrusion */
  depth: number
  z: number
  /** Narrative role of this block across the product */
  module: string
  core: string
  label: string
}

export const LOGO_BLOCKS: LogoBlock[] = [
  { id: 'b1', x: 26, y: 18, w: 48, h: 12.5, depth: 10, z: 0, module: 'Learn', core: 'Knowledge', label: 'Top bar' },
  { id: 'b2', x: 26, y: 32.5, w: 12.5, h: 12.5, depth: 10, z: 1, module: 'Build', core: 'Skills', label: 'Upper stem' },
  { id: 'b3', x: 26, y: 47, w: 33, h: 12.5, depth: 10, z: 0.5, module: 'Compete', core: 'Consistency', label: 'Middle bar' },
  { id: 'b4', x: 26, y: 61.5, w: 12.5, h: 9.5, depth: 10, z: 1.5, module: 'Connect', core: 'Community', label: 'Lower stem' },
  { id: 'b5', x: 26, y: 73, w: 12.5, h: 9.5, depth: 10, z: 2, module: 'Grow', core: 'Achievements', label: 'Base' },
]

export const JOURNEY = ['Learn', 'Build', 'Compete', 'Connect', 'Grow'] as const

/* ------------------------------------------------------------
   Reward ladder (proposed enhancement — clearly labelled in UI)
   ------------------------------------------------------------ */
export const LEVELS = [
  { name: 'Spark', tone: '#C08A5A', material: 'Bronze', min: 0 },
  { name: 'Ember', tone: '#D7D2CC', material: 'Brushed metal', min: 500 },
  { name: 'Flame', tone: '#FF791F', material: 'Orange crystal', min: 1500 },
  { name: 'Blaze', tone: '#FFC28A', material: 'Crystal gold', min: 3500 },
  { name: 'Inferno', tone: '#B9C2CC', material: 'Polished titanium', min: 6500 },
  { name: 'Fireblaze Elite', tone: '#FF4500', material: 'Molten obsidian', min: 11000 },
] as const

/* ------------------------------------------------------------
   Creator credit + honest disclaimer (Phase 26)
   ------------------------------------------------------------ */
export const CREATOR = {
  role: 'Independent UI/UX Redesign Concept',
  name: 'Abhishek Jha',
  titles: 'Creative Developer · UI/UX Designer · Product Builder',
  education: 'B.Tech CSE — Amity University Patna',
  portfolio: 'https://abhishek-portfolio-omega-rose.vercel.app/',
  linkedin: 'https://www.linkedin.com/in/abhishek-kumar-b8102b440',
  github: 'https://github.com/abhishekjhax63',
  email: 'netabhishek896@gmail.com',
}

export const DISCLAIMER =
  'This is an independent design and product experience concept created for demonstration purposes. It is not an official Fireblaze production application. All figures marked “sample” or “proposed” are illustrative and not official Fireblaze claims.'

/** Official public references used during research (Phase 1). */
export const OFFICIAL_LINKS = [
  { label: 'fireblaze.in', href: 'https://fireblaze.in/' },
  { label: 'fireblazeaischool.in', href: 'https://fireblazeaischool.in/' },
  { label: 'CampusX Ambassadors', href: 'https://fireblazeaischool.in/campusx-ambassadors/' },
  { label: 'Tech League', href: 'https://fireblazeaischool.in/tech-league/' },
]
