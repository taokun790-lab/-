'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { AnimatedCard } from './AnimatedCard'
import { resolveIcon } from '@/lib/icon-resolver'

interface IconCardProps {
  icon: string
  title: string
  titleZh?: string
  description: string
  descriptionZh?: string
  delay?: number
  className?: string
}

export function IconCard({ icon, title, titleZh, description, descriptionZh, delay = 0, className }: IconCardProps) {
  const IconComponent = resolveIcon(icon)

  return (
    <AnimatedCard delay={delay} className={cn('p-6 sm:p-8 group', className)}>
      <div className="w-12 h-12 rounded-xl bg-[#0E2344]/5 dark:bg-[#2F80ED]/10 flex items-center justify-center mb-5 group-hover:bg-[#2F80ED] dark:group-hover:bg-[#2F80ED] transition-colors duration-300">
        <IconComponent className="w-6 h-6 text-[#0E2344] dark:text-[#2F80ED] group-hover:text-white transition-colors duration-300" />
      </div>
      <h3 className="text-lg font-semibold text-[#0E2344] dark:text-white mb-2">{title}</h3>
      {titleZh && <p className="text-sm text-[#2F80ED] mb-2">{titleZh}</p>}
      <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
      {descriptionZh && <p className="text-xs text-muted-foreground/70 mt-1">{descriptionZh}</p>}
    </AnimatedCard>
  )
}
