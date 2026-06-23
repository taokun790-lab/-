'use client'

import { motion } from 'framer-motion'
import { Microscope, Layers, Sparkles, Wrench, Shield, FlaskConical, Cog, Beaker } from 'lucide-react'
import { SectionWrapper } from '@/components/home/SectionWrapper'
import { SectionTitle } from '@/components/shared/SectionTitle'
import { TECHNOLOGY_MATERIALS, SURFACE_TREATMENTS, COMPANY } from '@/lib/constants'

export function TechnologyPage() {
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
            Core Technology
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/50 text-lg max-w-xl mx-auto"
          >
            核心技术 — Patented multi-point contact technology for unmatched reliability
          </motion.p>
        </div>
      </section>

      {/* Multi-point Contact */}
      <SectionWrapper>
        <SectionTitle
          title="Multi-Point Contact Technology"
          titleZh="多点接触触指技术"
          description="Our patented multi-point contact technology (CN108899671A) uses individually sprung contact fingers that independently track surface irregularities, providing redundant electrical paths for maximum reliability."
          descriptionZh="我们的专利多点接触触指技术（CN108899671A）采用独立弹簧接触叶片，每个触点独立跟踪表面不规则，提供冗余电气路径以实现最大可靠性。"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {[
            { icon: Sparkles, title: 'Low Contact Resistance', zh: '低接触电阻', desc: 'Multiple independent contact points reduce overall resistance, minimizing power loss and heat generation.' },
            { icon: Layers, title: 'Self-Cleaning Action', zh: '自清洁作用', desc: 'The wiping motion during insertion and extraction removes oxide films from contact surfaces.' },
            { icon: Shield, title: 'Stable Conduction', zh: '稳定导电', desc: 'Redundant contact paths ensure uninterrupted current flow even if individual contacts experience issues.' },
            { icon: Wrench, title: 'Misalignment Compensation', zh: '错位补偿', desc: 'Individual spring fingers flex independently, accommodating angular and radial misalignment.' },
          ].map((item) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-6 rounded-2xl bg-white dark:bg-card border border-border hover:shadow-lg transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-xl bg-[#0E2344]/5 dark:bg-[#2F80ED]/10 flex items-center justify-center mb-4">
                <item.icon className="w-5 h-5 text-[#2F80ED]" />
              </div>
              <h3 className="text-sm font-semibold text-[#0E2344] dark:text-white mb-1">{item.title}</h3>
              <p className="text-xs text-[#2F80ED] mb-2">{item.zh}</p>
              <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Technology diagram */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl bg-[#0E2344] dark:bg-[#0A0A1A] border border-white/10 p-8 sm:p-12 text-center mb-16"
        >
          <h3 className="text-lg font-semibold text-white mb-6">Contact Configuration Diagram · 接触配置图</h3>
          <svg viewBox="0 0 600 250" className="w-full max-w-2xl mx-auto">
            {/* Conductor A */}
            <rect x="0" y="75" width="180" height="100" rx="12" fill="none" stroke="rgba(47,128,237,0.4)" strokeWidth="1.5" />
            <text x="90" y="130" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="13">Conductor A</text>
            {/* Conductor B */}
            <rect x="420" y="75" width="180" height="100" rx="12" fill="none" stroke="rgba(47,128,237,0.4)" strokeWidth="1.5" />
            <text x="510" y="130" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="13">Conductor B</text>
            {/* Contact bands */}
            <rect x="190" y="55" width="100" height="30" rx="6" fill="rgba(47,128,237,0.15)" stroke="#2F80ED" strokeWidth="1.5" />
            <rect x="190" y="95" width="100" height="30" rx="6" fill="rgba(47,128,237,0.15)" stroke="#2F80ED" strokeWidth="1.5" />
            <rect x="190" y="135" width="100" height="30" rx="6" fill="rgba(47,128,237,0.15)" stroke="#2F80ED" strokeWidth="1.5" />
            <rect x="190" y="175" width="100" height="30" rx="6" fill="rgba(47,128,237,0.15)" stroke="#2F80ED" strokeWidth="1.5" />
            {/* Contact fingers */}
            {[65, 80, 95, 105, 120, 135, 145].map((y, i) => (
              <line key={i} x1={290 + i * 5} y1={y} x2={420} y2={y} stroke="#2F80ED" strokeWidth="1" opacity="0.5" />
            ))}
            <text x="300" y="230" textAnchor="middle" fill="rgba(255,255,255,0.3)" fontSize="10">
              Multi-point contact fingers provide redundant electrical paths
            </text>
          </svg>
        </motion.div>
      </SectionWrapper>

      {/* Materials */}
      <SectionWrapper className="bg-[#F5F7FA] dark:bg-[#0D1117]">
        <SectionTitle
          title="Contact Materials"
          titleZh="接触材料"
          description="We select the optimal material for each application, balancing conductivity, temperature resistance, and mechanical properties."
          descriptionZh="我们为每种应用选择最佳材料，平衡导电性、耐温性和机械性能。"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {TECHNOLOGY_MATERIALS.map((mat) => (
            <motion.div
              key={mat.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-6 rounded-2xl bg-white dark:bg-card border border-border"
            >
              <FlaskConical className="w-6 h-6 text-[#2F80ED] mb-3" />
              <h4 className="font-semibold text-[#0E2344] dark:text-white mb-1">{mat.name}</h4>
              <p className="text-xs text-[#2F80ED] mb-2">{mat.nameZh}</p>
              <div className="inline-block px-2 py-1 rounded-full bg-[#2F80ED]/10 text-[#2F80ED] text-xs font-medium mb-3">
                {mat.tempRange}
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">{mat.properties}</p>
              <p className="text-[10px] text-muted-foreground/60 mt-1">{mat.propertiesZh}</p>
            </motion.div>
          ))}
        </div>

        {/* Surface Treatments */}
        <SectionTitle title="Surface Treatments" titleZh="表面处理" centered />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {SURFACE_TREATMENTS.map((treatment) => (
            <motion.div
              key={treatment.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-6 rounded-2xl bg-white dark:bg-card border border-border text-center"
            >
              <Beaker className="w-8 h-8 mx-auto mb-3 text-[#2F80ED]" />
              <h4 className="font-semibold text-[#0E2344] dark:text-white mb-1">{treatment.name}</h4>
              <p className="text-sm text-[#2F80ED] mb-2">{treatment.nameZh}</p>
              <p className="text-xs text-muted-foreground">{treatment.benefit}</p>
              <p className="text-[10px] text-muted-foreground/60 mt-1">{treatment.benefitZh}</p>
            </motion.div>
          ))}
        </div>

        {/* Patents */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 p-8 rounded-2xl bg-white dark:bg-card border border-border"
        >
          <div className="flex items-center gap-3 mb-6">
            <Shield className="w-6 h-6 text-[#2F80ED]" />
            <h3 className="text-xl font-semibold text-[#0E2344] dark:text-white">Patents & Certifications</h3>
          </div>
          <div className="space-y-3">
            {COMPANY.patents.map((patent) => (
              <div key={patent} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                <Cog className="w-4 h-4 text-[#2F80ED] mt-0.5 shrink-0" />
                <span className="text-sm text-muted-foreground font-mono">{patent}</span>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 mt-6">
            {COMPANY.certifications.map((cert) => (
              <span
                key={cert}
                className="px-3 py-1.5 rounded-full bg-[#2F80ED]/10 text-[#2F80ED] text-xs font-medium"
              >
                {cert}
              </span>
            ))}
          </div>
        </motion.div>
      </SectionWrapper>
    </>
  )
}
