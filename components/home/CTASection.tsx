'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { COMPANY } from '@/lib/constants'

export function CTASection() {
  return (
    <section className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0E2344] via-[#0A1628] to-[#0A0F1A]">
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 25% 25%, rgba(47,128,237,0.3) 0%, transparent 50%), radial-gradient(circle at 75% 75%, rgba(14,35,68,0.5) 0%, transparent 50%)' }} />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#2F80ED]/10 rounded-full blur-[100px] translate-x-1/3 -translate-y-1/3" />
      </div>

      <div className="relative section-padding text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto"
        >
          <div className="w-14 h-14 mx-auto mb-6 rounded-2xl bg-[#2F80ED]/20 flex items-center justify-center">
            <Zap className="w-7 h-7 text-[#2F80ED]" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 tracking-tight">
            Ready to Engineer Your Connection?
          </h2>
          <p className="text-white/50 text-lg mb-8 leading-relaxed">
            准备好为您的应用设计定制连接方案了吗？
          </p>
          <p className="text-white/40 text-sm mb-8 max-w-lg mx-auto">
            {COMPANY.descriptionEn}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact">
              <Button
                size="lg"
                className="bg-[#2F80ED] hover:bg-[#1C6FD6] text-white rounded-xl px-8 py-6 text-base font-semibold shadow-lg shadow-[#2F80ED]/25 group"
              >
                Request Engineering Consultation
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="/products">
              <Button
                variant="outline"
                size="lg"
                className="border-white/20 text-white hover:bg-white/10 rounded-xl px-8 py-6 text-base font-semibold"
              >
                Download Catalog
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
