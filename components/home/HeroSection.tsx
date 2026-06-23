'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Download, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { COMPANY } from '@/lib/constants'

export function HeroSection() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center overflow-hidden bg-[#0A0F1A]"
    >
      {/* Background */}
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0E2344] via-[#0A1628] to-[#0A0F1A]" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(47,128,237,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(47,128,237,0.3) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        {/* Radial glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[#2F80ED]/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-[#0E2344]/30 rounded-full blur-[100px]" />
        {/* Diagonal lines */}
        <div className="absolute inset-0 opacity-[0.02]">
          <svg width="100%" height="100%">
            <pattern id="diagonal" patternUnits="userSpaceOnUse" width="40" height="40">
              <line x1="0" y1="40" x2="40" y2="0" stroke="#2F80ED" strokeWidth="0.5" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#diagonal)" />
          </svg>
        </div>
      </motion.div>

      {/* Content */}
      <motion.div style={{ opacity }} className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-40">
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-[#2F80ED] animate-pulse" />
            <span className="text-xs sm:text-sm text-white/70 tracking-wide">
              {COMPANY.fullName} · {COMPANY.certifications[0]}
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.1] tracking-tight mb-6"
          >
            Custom High Current
            <br />
            Connectors for
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2F80ED] to-[#60A5FA]">
              Extreme Applications
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="text-base sm:text-lg lg:text-xl text-white/50 max-w-xl mb-10 leading-relaxed"
          >
            High Current · High Temperature · Vacuum Environment · Long Life
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link href="/contact">
              <Button
                size="lg"
                className="bg-[#2F80ED] hover:bg-[#1C6FD6] text-white rounded-xl px-8 py-6 text-base font-semibold shadow-lg shadow-[#2F80ED]/25 hover:shadow-[#2F80ED]/40 transition-all duration-300 group"
              >
                Request Engineering Support
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="/products">
              <Button
                variant="outline"
                size="lg"
                className="border-white/20 text-white hover:bg-white/10 rounded-xl px-8 py-6 text-base font-semibold backdrop-blur-sm group"
              >
                <Download className="mr-2 w-5 h-5" />
                Explore Products
                <ArrowRight className="ml-2 w-5 h-5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
              </Button>
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.65 }}
            className="flex flex-wrap gap-8 sm:gap-12 mt-16 pt-10 border-t border-white/10"
          >
            {[
              { value: '2000A+', label: 'Max Current', labelZh: '最大电流' },
              { value: '680°C', label: 'Max Temperature', labelZh: '最高耐温' },
              { value: '15+', label: 'Years Experience', labelZh: '行业经验' },
              { value: '10+', label: 'Patents', labelZh: '专利数量' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl sm:text-3xl font-bold text-white">{stat.value}</div>
                <div className="text-xs text-white/40 mt-1">
                  {stat.label}
                  <span className="block text-[10px] text-white/25">{stat.labelZh}</span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] text-white/30 uppercase tracking-[0.2em]">Scroll</span>
        <ChevronDown className="w-4 h-4 text-white/30 animate-bounce" />
      </motion.div>
    </section>
  )
}
