'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

export function SectionWrapper({
  children,
  className,
  id,
  dark,
}: {
  children: React.ReactNode
  className?: string
  id?: string
  dark?: boolean
}) {
  return (
    <section
      id={id}
      className={cn(
        'section-padding',
        dark && 'bg-[#0E2344] dark:bg-[#0A0A1A]',
        className
      )}
    >
      <div className="max-w-7xl mx-auto">{children}</div>
    </section>
  )
}
