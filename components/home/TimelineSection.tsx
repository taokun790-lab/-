'use client'

import { motion } from 'framer-motion'
import { SectionWrapper } from '@/components/home/SectionWrapper'
import { SectionTitle } from '@/components/shared/SectionTitle'
import { TIMELINE, COMPANY } from '@/lib/constants'

export function TimelineSection() {
  return (
    <SectionWrapper className="bg-[#F5F7FA] dark:bg-[#0D1117]">
      <SectionTitle
        label="Our Journey"
        title="Why Shoulian Electric"
        titleZh="为什么选择首连电气"
        description={`${COMPANY.taglineEn} — From a dedicated team of experts in 2010 to a high-tech enterprise serving global markets, our commitment to precision engineering has never wavered.`}
        descriptionZh={`${COMPANY.tagline} — 从2010年的专家团队到服务全球市场的高新技术企业，我们对精密工程的承诺从未动摇。`}
      />
      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-[#D5D8DC] dark:bg-white/10 md:-translate-x-px" />

        <div className="space-y-8 md:space-y-12">
          {TIMELINE.map((milestone, index) => {
            const isLeft = index % 2 === 0
            return (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex items-start gap-6 md:gap-0 ${
                  isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Dot on timeline */}
                <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-[#2F80ED] border-2 border-white dark:border-[#0D1117] -translate-x-1/2 mt-6 z-10" />

                {/* Content card */}
                <div className={`ml-12 md:ml-0 md:w-1/2 ${isLeft ? 'md:pr-16 md:text-right' : 'md:pl-16'}`}>
                  <div className="p-6 rounded-2xl bg-white dark:bg-card border border-border hover:shadow-lg transition-shadow duration-300">
                    <span className="inline-block px-3 py-1 rounded-full bg-[#2F80ED]/10 text-[#2F80ED] text-xs font-bold mb-3">
                      {milestone.year}
                    </span>
                    <h3 className="text-lg font-semibold text-[#0E2344] dark:text-white mb-1">
                      {milestone.title}
                    </h3>
                    <p className="text-sm text-[#2F80ED] mb-2">{milestone.titleZh}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{milestone.description}</p>
                    <p className="text-xs text-muted-foreground/60 mt-1">{milestone.descriptionZh}</p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </SectionWrapper>
  )
}
