import {
  Home,
  GraduationCap,
  Swords,
  Users,
  User,
  Trophy,
  Briefcase,
  Network,
  Presentation,
  Settings,
  Terminal,
  type LucideIcon,
} from 'lucide-react'

export type NavItem = {
  to: string
  label: string
  icon: LucideIcon
  /** shown in the mobile floating dock */
  dock?: boolean
  group?: 'primary' | 'grow' | 'meta'
}

export const NAV: NavItem[] = [
  { to: '/dashboard', label: 'Home', icon: Home, dock: true, group: 'primary' },
  { to: '/learn', label: 'Learn', icon: GraduationCap, dock: true, group: 'primary' },
  { to: '/challenges', label: 'Compete', icon: Swords, dock: true, group: 'primary' },
  { to: '/community', label: 'Community', icon: Users, dock: true, group: 'primary' },
  { to: '/profile', label: 'Profile', icon: User, dock: true, group: 'primary' },

  { to: '/hackathons', label: 'Hackathon Arena', icon: Terminal, group: 'grow' },
  { to: '/achievements', label: 'Achievements', icon: Trophy, group: 'grow' },
  { to: '/campusx', label: 'CampusX', icon: Network, group: 'grow' },
  { to: '/career', label: 'Career Hub', icon: Briefcase, group: 'grow' },
  { to: '/ecosystem', label: 'Ecosystem', icon: Network, group: 'grow' },

  { to: '/presentation', label: 'Presentation', icon: Presentation, group: 'meta' },
  { to: '/settings', label: 'Settings', icon: Settings, group: 'meta' },
]

export const DOCK_ITEMS = NAV.filter((n) => n.dock)
