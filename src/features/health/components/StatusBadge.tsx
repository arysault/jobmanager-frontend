import { cn } from '@/lib/utils'

const TONES = {
  success: 'bg-success/15 text-success border-success/40',
  warning: 'bg-warning/15 text-warning border-warning/40',
  destructive: 'bg-destructive/15 text-destructive border-destructive/40',
} as const

export function StatusBadge({ value }: { value: string }) {
  const normalized = value.toLowerCase()
  const tone =
    normalized === 'ok' ? 'success' : normalized === 'degraded' ? 'warning' : 'destructive'
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium',
        TONES[tone],
      )}
    >
      <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
      {value}
    </span>
  )
}
