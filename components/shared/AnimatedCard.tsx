'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

interface AnimatedCardProps {
  children: ReactNode
  className?: string
  delay?: number
  hover?: boolean
}

export function AnimatedCard({ children, className, delay = 0, hover = true }: AnimatedCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay }}
      whileHover={hover ? { y: -4, transition: { duration: 0.2 } } : undefined}
      className={cn(
        'bg-white dark:bg-card border border-border rounded-2xl overflow-hidden',
        hover && 'hover:shadow-xl hover:shadow-[#0E2344]/5 dark:hover:shadow-[#2F80ED]/5 transition-shadow duration-300',
        className
      )}
    >
      {children}
    </motion.div>
  )
}
