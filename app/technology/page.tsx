import type { Metadata } from 'next'
import { TechnologyPage } from './TechnologyPage'

export const metadata: Metadata = {
  title: 'Core Technology',
  description:
    'Explore Shoulian Electric\'s patented multi-point contact technology. Materials: Beryllium Copper, Nickel Alloy, Inconel, Stainless Steel. Surface treatments: Silver, Gold, Nickel plating.',
  keywords: [
    'multi-point contact technology', 'louvered contact band', 'spring contact', 'electrical contact technology',
    'connector materials', 'beryllium copper contact', 'inconel connector',
  ],
}

export default function Page() {
  return <TechnologyPage />
}
