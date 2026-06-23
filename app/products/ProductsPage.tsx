'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { resolveIcon } from '@/lib/icon-resolver'
import { SectionWrapper } from '@/components/home/SectionWrapper'
import { SectionTitle } from '@/components/shared/SectionTitle'
import { PRODUCT_CATEGORIES, FEATURED_PRODUCTS } from '@/lib/constants'
import type { ProductCategory } from '@/lib/types'
import { cn } from '@/lib/utils'

const FILTERS: Array<{ value: ProductCategory | 'all'; label: string; labelZh: string }> = [
  { value: 'all', label: 'All Products', labelZh: '全部产品' },
  { value: 'high-current', label: 'High Current', labelZh: '大电流' },
  { value: 'high-temperature', label: 'High Temp', labelZh: '耐高温' },
  { value: 'vacuum', label: 'Vacuum', labelZh: '真空' },
  { value: 'fork-socket', label: 'Fork Socket', labelZh: '叉形插座' },
  { value: 'rack-panel', label: 'Rack & Panel', labelZh: '机架面板' },
  { value: 'docking', label: 'Docking', labelZh: '对接' },
]

export function ProductsPage() {
  const [activeFilter, setActiveFilter] = useState<ProductCategory | 'all'>('all')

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
            Product Portfolio
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/50 text-lg max-w-xl mx-auto"
          >
            产品中心 — Custom engineered connectors for every extreme application
          </motion.p>
        </div>
      </section>

      {/* Filters */}
      <SectionWrapper className="pt-8 pb-0">
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {FILTERS.map((filter) => (
            <button
              key={filter.value}
              onClick={() => setActiveFilter(filter.value)}
              className={cn(
                'px-4 py-2 rounded-full text-sm font-medium transition-all duration-200',
                activeFilter === filter.value
                  ? 'bg-[#0E2344] dark:bg-[#2F80ED] text-white shadow-md'
                  : 'bg-white dark:bg-card border border-border text-muted-foreground hover:border-[#2F80ED]/30'
              )}
            >
              {filter.label}
              <span className="block text-[10px] opacity-60">{filter.labelZh}</span>
            </button>
          ))}
        </div>
      </SectionWrapper>

      {/* Categories */}
      <SectionWrapper className="pt-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {PRODUCT_CATEGORIES.filter(
              (cat) => activeFilter === 'all' || cat.id === activeFilter
            ).map((category, index) => {
              const IconComponent = resolveIcon(category.icon)
              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  id={category.id}
                  className="rounded-2xl bg-white dark:bg-card border border-border overflow-hidden hover:shadow-xl transition-all duration-300 group"
                >
                  <div className="h-48 bg-gradient-to-br from-[#0E2344] via-[#1A3A6B] to-[#2F80ED] relative flex items-center justify-center">
                    <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.3),transparent_70%)]" />
                    <IconComponent className="w-16 h-16 text-white/40" />
                    <span className="absolute bottom-3 right-4 text-[10px] text-white/40 uppercase font-mono">
                      {category.id}
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-[#0E2344] dark:text-white mb-1 group-hover:text-[#2F80ED] transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-sm text-[#2F80ED] mb-3">{category.nameZh}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                      {category.description}
                    </p>
                    <p className="text-xs text-muted-foreground/60 mb-3">{category.descriptionZh}</p>
                    <div>
                      <h4 className="text-xs font-semibold text-[#0E2344] dark:text-white/70 uppercase tracking-wide mb-2">
                        Applications
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {category.applications.map((app, i) => (
                          <span
                            key={app}
                            className="text-[10px] px-2 py-0.5 rounded-full bg-[#F5F7FA] dark:bg-muted text-muted-foreground"
                          >
                            {app}
                            <span className="ml-1 text-[9px] opacity-60">{category.applicationsZh[i]}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </AnimatePresence>
      </SectionWrapper>

      {/* Featured Products Table */}
      <SectionWrapper className="bg-[#F5F7FA] dark:bg-[#0D1117]">
        <SectionTitle
          title="Featured Product Specifications"
          titleZh="精选产品规格"
        />
        <div className="overflow-x-auto rounded-xl border border-border bg-white dark:bg-card">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/50">
                <th className="text-left px-4 py-3 font-semibold text-[#0E2344] dark:text-white">Product</th>
                <th className="text-left px-4 py-3 font-semibold text-[#0E2344] dark:text-white">产品名称</th>
                <th className="text-left px-4 py-3 font-semibold text-[#0E2344] dark:text-white hidden sm:table-cell">Key Specs</th>
              </tr>
            </thead>
            <tbody>
              {FEATURED_PRODUCTS.map((product, i) => {
                const specs = Object.entries(product)
                  .filter(([key]) => !['id', 'name', 'nameZh', 'image'].includes(key))
                  .map(([key, value]) => `${key}: ${value}`)
                  .join(' · ')
                return (
                  <tr key={product.id} className={i % 2 === 0 ? 'bg-muted/20' : ''}>
                    <td className="px-4 py-3 font-medium text-[#0E2344] dark:text-white">
                      {product.name}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground text-xs">{product.nameZh}</td>
                    <td className="px-4 py-3 text-muted-foreground text-xs hidden sm:table-cell font-mono">
                      {specs}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </SectionWrapper>
    </>
  )
}
