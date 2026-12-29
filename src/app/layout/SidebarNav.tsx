import { NavLink } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { NAV_ITEMS } from './nav-items'

const itemClass =
  'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background'

export function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav aria-label="Main">
      <ul className="flex flex-col gap-1">
        {NAV_ITEMS.map(({ label, to, icon: Icon }) => (
          <li key={label}>
            {to ? (
              <NavLink
                to={to}
                end
                onClick={onNavigate}
                className={({ isActive }) =>
                  cn(
                    itemClass,
                    isActive
                      ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                      : 'text-sidebar-foreground hover:bg-sidebar-accent/60',
                  )
                }
              >
                <Icon className="size-4" aria-hidden="true" />
                {label}
              </NavLink>
            ) : (
              <span className={cn(itemClass, 'cursor-not-allowed text-muted-foreground')}>
                <Icon className="size-4" aria-hidden="true" />
                {label}
                <span className="sr-only">(coming soon)</span>
                <span
                  aria-hidden="true"
                  className="ml-auto rounded-full border px-2 py-0.5 text-xs font-normal"
                >
                  Soon
                </span>
              </span>
            )}
          </li>
        ))}
      </ul>
    </nav>
  )
}
