'use client'

import { motion } from 'framer-motion'

interface SectionTitleProps {
  label?: string
  labelZh?: string
  title: string
  titleZh?: string
  description?: string
  descriptionZh?: string
  centered?: boolean
  light?: boolean
}

export function SectionTitle({
  label,
  title,
  titleZh,
  description,
  descriptionZh,
  centered = true,
  light = false,
}: SectionTitleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
      className={`mb-12 sm:mb-16 ${centered ? 'text-center' : ''}`}
    >
      {label && (
        <span className="inline-block text-sm font-semibold tracking-[0.2em] uppercase text-[#2F80ED] mb-3">
          {label}
        </span>
      )}
      <h2
        className={`text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4 ${
          light ? 'text-white' : 'text-[#0E2344] dark:text-white'
        }`}
      >
        {title}
      </h2>
      {titleZh && (
        <p className={`text-lg sm:text-xl mb-4 ${light ? 'text-white/70' : 'text-muted-foreground'}`}>
          {titleZh}
        </p>
      )}
      {description && (
        <p
          className={`max-w-2xl ${centered ? 'mx-auto' : ''} text-base sm:text-lg leading-relaxed ${
            light ? 'text-white/60' : 'text-muted-foreground'
          }`}
        >
          {description}
          {descriptionZh && (
            <>
              <br />
              <span className="text-sm">{descriptionZh}</span>
            </>
          )}
        </p>
      )}
    </motion.div>
  )
}
