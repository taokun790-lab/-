import type { Metadata } from 'next'
import { ProductsPage } from './ProductsPage'

export const metadata: Metadata = {
  title: 'Products',
  description:
    'Explore Shoulian Electric\'s complete range of custom industrial connectors — high current, high temperature, vacuum, fork socket, rack & panel, and docking connectors. Up to 2000A, 680°C.',
  keywords: [
    'high current connector', 'high temperature connector', 'vacuum connector', 'fork socket connector',
    'rack panel connector', 'docking connector', 'industrial connector', '大电流连接器', '耐高温连接器',
  ],
}

export default function Page() {
  return <ProductsPage />
}
