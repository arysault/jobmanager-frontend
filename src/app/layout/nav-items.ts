import { Briefcase, Home, KanbanSquare, Sparkles, type LucideIcon } from 'lucide-react'

export interface NavItem {
  label: string
  icon: LucideIcon
  /** Missing `to` means the section is not available yet. */
  to?: string
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/', icon: Home },
  { label: 'Applications', icon: Briefcase },
  { label: 'Board', icon: KanbanSquare },
  { label: 'Matching', icon: Sparkles },
]
