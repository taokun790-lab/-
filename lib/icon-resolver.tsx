import { type ComponentType } from 'react'
import * as LucideIcons from 'lucide-react'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyIcon = ComponentType<any>

export function resolveIcon(name: string, fallback: string = 'Zap'): AnyIcon {
  const icons = LucideIcons as unknown as Record<string, AnyIcon>
  return icons[name] || icons[fallback] || (LucideIcons.Zap as unknown as AnyIcon)
}
