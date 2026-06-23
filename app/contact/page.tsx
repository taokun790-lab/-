import type { Metadata } from 'next'
import { ContactPage } from './ContactPage'

export const metadata: Metadata = {
  title: 'Request Engineering Consultation',
  description:
    'Contact Shoulian Electric for custom connector engineering support. Single piece orders accepted. Fast prototype delivery. High current, high temperature, vacuum connector specialists.',
  keywords: [
    'custom connector consultation', 'connector engineering support', 'contact connector manufacturer',
    'custom electrical connector', '连接器定制咨询', '工程支持',
  ],
}

export default function Page() {
  return <ContactPage />
}
