'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { resolveIcon } from '@/lib/icon-resolver'
import { SectionWrapper } from '@/components/shared/SectionWrapper'
import { SectionTitle } from '@/components/shared/SectionTitle'
import { PRODUCT_CATEGORIES } from '@/lib/constants'
import { cn } from '@/lib/utils'

export function ProductCategories() {
  return (
    <SectionWrapper>
      <SectionTitle
        label="Product Categories"
        title="Engineered for Every Extreme"
        titleZh="为每一种极端工况而设计"
        description="From 2000A high-current to 680°C high-temperature, vacuum to automated docking — we have the right connector solution."
        descriptionZh="从2000A大电流到680°C高温，从真空到自动化对接——我们拥有正确的连接器解决方案。"
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PRODUCT_CATEGORIES.map((category, index) => {
          const IconComponent = resolveIcon(category.icon)
          return (
            <Link key={category.id} href={`/products#${category.id}`}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -4 }}
                className={cn(
                  'group relative h-full rounded-2xl overflow-hidden cursor-pointer',
                  'bg-white dark:bg-card border border-border',
                  'hover:shadow-xl hover:shadow-[#0E2344]/5 dark:hover:shadow-[#2F80ED]/5 transition-all duration-300'
                )}
              >
                {/* Gradient overlay image placeholder */}
                <div className="h-48 bg-gradient-to-br from-[#0E2344] via-[#1A3A6B] to-[#2F80ED] relative overflow-hidden">
                  <div className="absolute inset-0 opacity-20">
                    <div
                      className="w-full h-full"
                      style={{
                        backgroundImage:
                          'radial-gradient(circle at 30% 50%, rgba(255,255,255,0.1) 0%, transparent 50%), radial-gradient(circle at 70% 80%, rgba(47,128,237,0.3) 0%, transparent 50%)',
                      }}
                    />
                  </div>
                  <div className="absolute top-4 right-4 w-12 h-12 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center">
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <span className="text-[10px] font-medium text-white/60 uppercase tracking-[0.15em] bg-white/10 px-2 py-1 rounded-full">
                      {category.id}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-lg font-semibold text-[#0E2344] dark:text-white mb-1 group-hover:text-[#2F80ED] transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-sm text-[#2F80ED] mb-3">{category.nameZh}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-2">
                    {category.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {category.applications.slice(0, 3).map((app, i) => (
                      <span
                        key={app}
                        className="text-[10px] px-2 py-0.5 rounded-full bg-[#F5F7FA] dark:bg-muted text-muted-foreground"
                      >
                        {app}
                      </span>
                    ))}
                  </div>
                  <div className="mt-4 flex items-center gap-1 text-sm font-medium text-[#2F80ED] opacity-0 group-hover:opacity-100 translate-x-0 group-hover:translate-x-1 transition-all duration-300">
                    Learn more <ArrowRight className="w-3 h-3" />
                  </div>
                </div>
              </motion.div>
            </Link>
          )
        })}
      </div>
    </SectionWrapper>
  )
}
