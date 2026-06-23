'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { resolveIcon } from '@/lib/icon-resolver'
import { SectionWrapper } from '@/components/home/SectionWrapper'
import { SectionTitle } from '@/components/shared/SectionTitle'
import { INDUSTRIES } from '@/lib/constants'

export function IndustriesSection() {
  return (
    <SectionWrapper className="bg-[#F5F7FA] dark:bg-[#0D1117]">
      <SectionTitle
        label="Industries"
        title="Serving Critical Applications Worldwide"
        titleZh="服务全球关键应用"
        description="Our connectors power the world's most demanding industries — from semiconductor fabs to electric vehicles, power grids to particle accelerators."
        descriptionZh="从半导体工厂到电动汽车，从电网到粒子加速器，我们的连接器为全球最严苛的行业提供动力。"
      />
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {INDUSTRIES.map((industry, index) => {
          const IconComponent = resolveIcon(industry.icon, 'Factory')
          return (
            <Link key={industry.id} href="/industries">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="group p-5 rounded-2xl bg-white dark:bg-card border border-border hover:border-[#2F80ED]/30 hover:shadow-lg transition-all duration-300 text-center"
              >
                <div className="w-10 h-10 mx-auto mb-3 rounded-xl bg-[#0E2344]/5 dark:bg-[#2F80ED]/10 flex items-center justify-center group-hover:bg-[#2F80ED] dark:group-hover:bg-[#2F80ED] transition-colors duration-300">
                  <IconComponent className="w-5 h-5 text-[#0E2344] dark:text-[#2F80ED] group-hover:text-white transition-colors duration-300" />
                </div>
                <h4 className="text-sm font-semibold text-[#0E2344] dark:text-white group-hover:text-[#2F80ED] transition-colors">
                  {industry.name}
                </h4>
                <p className="text-xs text-muted-foreground mt-1">{industry.nameZh}</p>
              </motion.div>
            </Link>
          )
        })}
      </div>
      <div className="text-center mt-10">
        <Link
          href="/industries"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#2F80ED] hover:text-[#1C6FD6] transition-colors"
        >
          View all industries & applications →
        </Link>
      </div>
    </SectionWrapper>
  )
}
