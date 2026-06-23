'use client'

import { SectionWrapper } from '@/components/shared/SectionWrapper'
import { SectionTitle } from '@/components/shared/SectionTitle'
import { IconCard } from '@/components/shared/IconCard'
import { ADVANTAGES } from '@/lib/constants'

export function AdvantagesSection() {
  return (
    <SectionWrapper className="bg-[#F5F7FA] dark:bg-[#0D1117]">
      <SectionTitle
        label="Core Advantages"
        title="Why Choose Shoulian Electric"
        titleZh="为什么选择首连电气"
        description="Our patented multi-point contact technology delivers unmatched reliability in the most demanding industrial environments."
        descriptionZh="我们的专利多点接触技术在最严苛的工业环境中提供无与伦比的可靠性。"
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {ADVANTAGES.map((advantage, index) => (
          <IconCard
            key={advantage.id}
            icon={advantage.icon}
            title={advantage.title}
            titleZh={advantage.titleZh}
            description={advantage.description}
            descriptionZh={advantage.descriptionZh}
            delay={index * 0.08}
          />
        ))}
      </div>
    </SectionWrapper>
  )
}
