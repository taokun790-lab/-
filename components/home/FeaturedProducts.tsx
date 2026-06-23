'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { SectionWrapper } from '@/components/home/SectionWrapper'
import { SectionTitle } from '@/components/shared/SectionTitle'
import { SpecBadge } from '@/components/shared/SpecBadge'
import { FEATURED_PRODUCTS } from '@/lib/constants'

export function FeaturedProducts() {
  return (
    <SectionWrapper>
      <SectionTitle
        label="Featured Products"
        title="Engineered for Performance"
        titleZh="为性能而设计"
        description="Explore our range of high-performance connectors trusted by industry leaders in power, semiconductor, and EV sectors."
        descriptionZh="探索我们的高性能连接器系列，深受电力、半导体和电动汽车行业领导者的信赖。"
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {FEATURED_PRODUCTS.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: index * 0.06 }}
            className="group rounded-2xl bg-white dark:bg-card border border-border hover:shadow-xl hover:shadow-[#0E2344]/5 dark:hover:shadow-[#2F80ED]/5 transition-all duration-300 overflow-hidden"
          >
            {/* Image placeholder */}
            <div className="h-40 bg-gradient-to-br from-[#0E2344] to-[#1A3A6B] relative overflow-hidden">
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_50%_50%,rgba(47,128,237,0.5),transparent_70%)]" />
              <div className="absolute bottom-2 left-3">
                <span className="text-[10px] font-mono text-white/40 uppercase">{product.id}</span>
              </div>
            </div>

            <div className="p-5">
              <h3 className="text-sm font-semibold text-[#0E2344] dark:text-white mb-1 group-hover:text-[#2F80ED] transition-colors">
                {product.name}
              </h3>
              <p className="text-xs text-[#2F80ED] mb-4">{product.nameZh}</p>
              <div className="space-y-2">
                {Object.entries(product)
                  .filter(([key]) => !['id', 'name', 'nameZh', 'image'].includes(key))
                  .map(([key, value]) => (
                    <SpecBadge key={key} label={key.replace(/([A-Z])/g, ' $1').trim()} value={String(value)} />
                  ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      <div className="text-center mt-10">
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#2F80ED] hover:text-[#1C6FD6] transition-colors"
        >
          View all products <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </SectionWrapper>
  )
}
