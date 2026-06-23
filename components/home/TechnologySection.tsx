'use client'

import { motion } from 'framer-motion'
import { Microscope, Layers, Sparkles, Wrench } from 'lucide-react'
import { SectionWrapper } from '@/components/home/SectionWrapper'
import { SectionTitle } from '@/components/shared/SectionTitle'
import { TECHNOLOGY_MATERIALS, SURFACE_TREATMENTS } from '@/lib/constants'

export function TechnologySection() {
  return (
    <SectionWrapper dark>
      <SectionTitle
        label="Core Technology"
        title="Multi-Point Contact Technology"
        titleZh="多点接触触指技术"
        description="Our patented multi-point contact technology uses individually sprung contact fingers that independently track surface irregularities, ensuring stable electrical conduction with self-cleaning action."
        descriptionZh="我们的专利多点接触触指技术采用独立弹簧接触叶片，每个触点独立跟踪表面不规则，确保稳定导电并具有自清洁作用。"
        light
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left: Diagram placeholder */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="aspect-[4/3] rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden">
            <div className="text-center p-8">
              <svg viewBox="0 0 400 300" className="w-full max-w-md mx-auto">
                {/* Outer ring */}
                <circle cx="200" cy="150" r="100" fill="none" stroke="rgba(47,128,237,0.2)" strokeWidth="2" />
                <circle cx="200" cy="150" r="80" fill="none" stroke="rgba(47,128,237,0.3)" strokeWidth="1.5" strokeDasharray="4 4" />
                {/* Inner conductor */}
                <circle cx="200" cy="150" r="40" fill="rgba(47,128,237,0.1)" stroke="#2F80ED" strokeWidth="2" />
                {/* Contact fingers */}
                {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
                  const rad = (angle * Math.PI) / 180
                  const x1 = 200 + 42 * Math.cos(rad)
                  const y1 = 150 + 42 * Math.sin(rad)
                  const x2 = 200 + 75 * Math.cos(rad)
                  const y2 = 150 + 75 * Math.sin(rad)
                  return (
                    <g key={angle}>
                      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#2F80ED" strokeWidth="3" strokeLinecap="round" />
                      <circle cx={x2} cy={y2} r="5" fill="#2F80ED" opacity="0.8" />
                    </g>
                  )
                })}
                {/* Annotations */}
                <text x="200" y="270" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="11">
                  Multi-Point Contact Configuration
                </text>
                <text x="200" y="288" textAnchor="middle" fill="rgba(255,255,255,0.3)" fontSize="9">
                  多点接触触指配置
                </text>
              </svg>
            </div>
          </div>
        </motion.div>

        {/* Right: Benefits */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-xl font-semibold text-white mb-6">Technology Benefits</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            {[
              { icon: Sparkles, title: 'Low Contact Resistance', zh: '低接触电阻', desc: 'Each finger provides independent contact force for minimal resistance.' },
              { icon: Layers, title: 'Self-Cleaning Effect', zh: '自清洁效果', desc: 'Wiping action during mating removes oxidation films.' },
              { icon: Wrench, title: 'Misalignment Compensation', zh: '错位补偿', desc: 'Individual fingers flex to accommodate angular and radial offset.' },
              { icon: Microscope, title: 'Stable Conduction', zh: '稳定导电', desc: 'Multiple redundant contact points ensure signal integrity.' },
            ].map((item) => (
              <div key={item.title} className="p-4 rounded-xl bg-white/5 border border-white/10">
                <item.icon className="w-5 h-5 text-[#2F80ED] mb-2" />
                <h4 className="text-sm font-semibold text-white mb-0.5">{item.title}</h4>
                <p className="text-[10px] text-[#2F80ED] mb-1">{item.zh}</p>
                <p className="text-xs text-white/40">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Surface treatments */}
          <h3 className="text-lg font-semibold text-white mb-4">Surface Treatments</h3>
          <div className="flex flex-wrap gap-2">
            {SURFACE_TREATMENTS.map((treatment) => (
              <div
                key={treatment.name}
                className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-sm"
              >
                <span className="text-white font-medium">{treatment.name}</span>
                <span className="text-white/40 mx-1.5">·</span>
                <span className="text-white/50 text-xs">{treatment.nameZh}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Materials table */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mt-16"
      >
        <h3 className="text-lg font-semibold text-white mb-4">Contact Materials</h3>
        <div className="overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-white/5">
                <th className="text-left px-4 py-3 text-white/70 font-medium">Material</th>
                <th className="text-left px-4 py-3 text-white/70 font-medium">Max Temp</th>
                <th className="text-left px-4 py-3 text-white/70 font-medium hidden sm:table-cell">Properties</th>
              </tr>
            </thead>
            <tbody>
              {TECHNOLOGY_MATERIALS.map((mat, i) => (
                <tr key={mat.name} className={i % 2 === 0 ? 'bg-white/[0.02]' : ''}>
                  <td className="px-4 py-3">
                    <div className="font-medium text-white">{mat.name}</div>
                    <div className="text-xs text-white/40">{mat.nameZh}</div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-block px-2 py-1 rounded-full bg-[#2F80ED]/10 text-[#2F80ED] text-xs font-medium">
                      {mat.tempRange}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-white/50 text-xs leading-relaxed hidden sm:table-cell">
                    {mat.properties}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </SectionWrapper>
  )
}
