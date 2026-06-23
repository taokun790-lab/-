import type { Metadata } from 'next'
import { IndustriesPage } from './IndustriesPage'

export const metadata: Metadata = {
  title: 'Industries & Applications',
  description:
    'Shoulian Electric connectors serve critical industries worldwide — semiconductor, EV, power distribution, medical, robotics, railway, and more. Custom solutions for every application.',
  keywords: [
    'semiconductor connector', 'EV connector', 'power distribution connector', 'industrial connector',
    'medical connector', 'robotics connector', 'railway connector', 'semiconductor equipment connector',
  ],
}

export default function Page() {
  return <IndustriesPage />
}
