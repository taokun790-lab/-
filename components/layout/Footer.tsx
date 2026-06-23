import Link from 'next/link'
import { Zap, Mail, Phone, MapPin } from 'lucide-react'
import { COMPANY, NAV_ITEMS, PRODUCT_CATEGORIES } from '@/lib/constants'

const footerLinks = {
  company: {
    title: 'Company',
    titleZh: '公司',
    items: [
      { label: 'About Us', labelZh: '关于我们', href: '/' },
      { label: 'Technology', labelZh: '核心技术', href: '/technology' },
      { label: 'Industries', labelZh: '行业应用', href: '/industries' },
      { label: 'Contact', labelZh: '联系我们', href: '/contact' },
    ],
  },
  products: {
    title: 'Products',
    titleZh: '产品',
    items: PRODUCT_CATEGORIES.slice(0, 4).map((cat) => ({
      label: cat.name,
      labelZh: cat.nameZh,
      href: '/products',
    })),
  },
  industries: {
    title: 'Industries',
    titleZh: '行业',
    items: [
      { label: 'Semiconductor', labelZh: '半导体', href: '/industries' },
      { label: 'EV & Battery', labelZh: '电动汽车与电池', href: '/industries' },
      { label: 'Power Distribution', labelZh: '电力分配', href: '/industries' },
      { label: 'Industrial Automation', labelZh: '工业自动化', href: '/industries' },
    ],
  },
  support: {
    title: 'Support',
    titleZh: '支持',
    items: [
      { label: 'Engineering Inquiry', labelZh: '工程咨询', href: '/contact' },
      { label: 'Custom Design', labelZh: '定制设计', href: '/contact' },
      { label: 'Technical Docs', labelZh: '技术文档', href: '/technology' },
      { label: 'Certifications', labelZh: '资质认证', href: '/technology' },
    ],
  },
}

export function Footer() {
  return (
    <footer className="bg-[#0E2344] dark:bg-[#070D1A] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer */}
        <div className="py-16 lg:py-20">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-12">
            {/* Brand */}
            <div className="col-span-2 md:col-span-1">
              <Link href="/" className="flex items-center gap-2.5 mb-4">
                <div className="w-9 h-9 rounded-lg bg-[#2F80ED] flex items-center justify-center">
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-sm font-bold leading-tight">{COMPANY.name}</div>
                  <div className="text-[10px] text-white/50 leading-tight tracking-wider uppercase">
                    {COMPANY.nameEn}
                  </div>
                </div>
              </Link>
              <p className="text-sm text-white/50 leading-relaxed mb-6 max-w-xs">
                {COMPANY.descriptionEn}
              </p>
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-sm text-white/40">
                  <MapPin className="w-4 h-4 text-[#2F80ED]" />
                  {COMPANY.locationEn}
                </div>
                <div className="flex items-center gap-2 text-sm text-white/40">
                  <Phone className="w-4 h-4 text-[#2F80ED]" />
                  {COMPANY.phone}
                </div>
                <div className="flex items-center gap-2 text-sm text-white/40">
                  <Mail className="w-4 h-4 text-[#2F80ED]" />
                  {COMPANY.email}
                </div>
              </div>
            </div>

            {/* Link columns */}
            {Object.entries(footerLinks).map(([key, section]) => (
              <div key={key}>
                <h4 className="text-sm font-semibold mb-4 text-white/90">
                  {section.title}
                  <span className="block text-[10px] font-normal text-white/40">{section.titleZh}</span>
                </h4>
                <ul className="space-y-2.5">
                  {section.items.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="text-sm text-white/50 hover:text-[#2F80ED] transition-colors duration-200"
                      >
                        {item.label}
                        <span className="block text-[10px] text-white/30">{item.labelZh}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30">
            &copy; {new Date().getFullYear()} {COMPANY.fullNameEn}. All rights reserved.
          </p>
          <p className="text-xs text-white/30">
            {COMPANY.certifications[0]} · {COMPANY.certifications[1]}
          </p>
        </div>
      </div>
    </footer>
  )
}
