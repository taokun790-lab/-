import { cn } from '@/lib/utils'

interface SpecBadgeProps {
  label: string
  value: string
  className?: string
}

export function SpecBadge({ label, value, className }: SpecBadgeProps) {
  return (
    <div className={cn('flex items-center gap-2 text-sm', className)}>
      <span className="text-xs font-medium text-[#2F80ED] uppercase tracking-wide">{label}</span>
      <span className="font-semibold text-[#0E2344] dark:text-white">{value}</span>
    </div>
  )
}
