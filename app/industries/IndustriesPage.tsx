'use client'

import { motion } from 'framer-motion'
import { resolveIcon } from '@/lib/icon-resolver'
import { SectionWrapper } from '@/components/home/SectionWrapper'
import { SectionTitle } from '@/components/shared/SectionTitle'
import { INDUSTRIES } from '@/lib/constants'

export function IndustriesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-gradient-to-b from-[#0E2344] to-[#0A1628] dark:from-[#070D1A] dark:to-[#0A0A1A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl font-bold text-white mb-4"
          >
            Industries & Applications
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/50 text-lg max-w-xl mx-auto"
          >
            行业应用 — Powering the world&apos;s most demanding industries with reliable connectivity
          </motion.p>
        </div>
      </section>

      <SectionWrapper>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {INDUSTRIES.map((industry, index) => {
            const IconComponent = resolveIcon(industry.icon, 'Factory')
            return (
              <motion.div
                key={industry.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                whileHover={{ y: -2 }}
                className="group p-6 rounded-2xl bg-white dark:bg-card border border-border hover:shadow-lg hover:border-[#2F80ED]/20 transition-all duration-300 flex gap-5"
              >
                <div className="w-14 h-14 rounded-xl bg-[#0E2344]/5 dark:bg-[#2F80ED]/10 flex items-center justify-center shrink-0 group-hover:bg-[#2F80ED] transition-colors duration-300">
                  <IconComponent className="w-7 h-7 text-[#0E2344] dark:text-[#2F80ED] group-hover:text-white transition-colors duration-300" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#0E2344] dark:text-white mb-1 group-hover:text-[#2F80ED] transition-colors">
                    {industry.name}
                  </h3>
                  <p className="text-sm text-[#2F80ED] mb-2">{industry.nameZh}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{industry.description}</p>
                  <p className="text-xs text-muted-foreground/60 mt-1">{industry.descriptionZh}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </SectionWrapper>
    </>
  )
}
