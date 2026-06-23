import { HeroSection } from '@/components/home/HeroSection'
import { AdvantagesSection } from '@/components/home/AdvantagesSection'
import { ProductCategories } from '@/components/home/ProductCategories'
import { TechnologySection } from '@/components/home/TechnologySection'
import { IndustriesSection } from '@/components/home/IndustriesSection'
import { FeaturedProducts } from '@/components/home/FeaturedProducts'
import { TimelineSection } from '@/components/home/TimelineSection'
import { CTASection } from '@/components/home/CTASection'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AdvantagesSection />
      <ProductCategories />
      <TechnologySection />
      <IndustriesSection />
      <FeaturedProducts />
      <TimelineSection />
      <CTASection />
    </>
  )
}
