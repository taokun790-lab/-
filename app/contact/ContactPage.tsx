'use client'

import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, Send, Check } from 'lucide-react'
import { SectionWrapper } from '@/components/home/SectionWrapper'
import { SectionTitle } from '@/components/shared/SectionTitle'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import { COMPANY } from '@/lib/constants'

export function ContactPage() {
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
            Request Engineering Consultation
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/50 text-lg max-w-xl mx-auto"
          >
            工程咨询 — Tell us about your application and we&apos;ll design the right connector solution
          </motion.p>
        </div>
      </section>

      <SectionWrapper>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact info sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-[#0E2344] dark:text-white mb-4">Contact Information</h3>
                <div className="space-y-4">
                  {[
                    { icon: MapPin, label: 'Address', value: COMPANY.address, valueZh: COMPANY.addressEn },
                    { icon: Phone, label: 'Phone', value: COMPANY.phone, valueZh: '' },
                    { icon: Mail, label: 'Email', value: COMPANY.email, valueZh: '' },
                    { icon: Clock, label: 'Response Time', value: 'Within 24 hours', valueZh: '24小时内回复' },
                  ].map((item) => (
                    <div key={item.label} className="flex gap-3">
                      <div className="w-9 h-9 rounded-lg bg-[#0E2344]/5 dark:bg-[#2F80ED]/10 flex items-center justify-center shrink-0">
                        <item.icon className="w-4 h-4 text-[#2F80ED]" />
                      </div>
                      <div>
                        <div className="text-xs text-muted-foreground">{item.label}</div>
                        <div className="text-sm font-medium text-[#0E2344] dark:text-white">{item.value}</div>
                        {item.valueZh && <div className="text-xs text-muted-foreground/60">{item.valueZh}</div>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#F5F7FA] dark:bg-card border border-border">
                <h4 className="text-sm font-semibold text-[#0E2344] dark:text-white mb-2">Why work with us?</h4>
                <ul className="space-y-2">
                  {[
                    'Single piece orders accepted · 接受单件订单',
                    'Fast prototype delivery · 快速原型交付',
                    'Custom engineering at no extra design fee · 免费定制工程设计',
                    'Global shipping · 全球发货',
                    'ISO certified quality · ISO质量认证',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs text-muted-foreground">
                      <Check className="w-3 h-3 text-green-500 mt-0.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-card border border-border shadow-sm"
            >
              <h3 className="text-xl font-semibold text-[#0E2344] dark:text-white mb-6">
                Engineering Inquiry Form · 工程咨询表
              </h3>

              <form className="space-y-6">
                {/* Contact info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1.5 text-[#0E2344] dark:text-white">
                      Company <span className="text-muted-foreground text-xs">公司名称</span> *
                    </label>
                    <Input placeholder="Your company name" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5 text-[#0E2344] dark:text-white">
                      Name <span className="text-muted-foreground text-xs">姓名</span> *
                    </label>
                    <Input placeholder="Your name" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5 text-[#0E2344] dark:text-white">
                      Department <span className="text-muted-foreground text-xs">部门</span>
                    </label>
                    <Input placeholder="Engineering / R&D / Procurement" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5 text-[#0E2344] dark:text-white">
                      Phone <span className="text-muted-foreground text-xs">电话</span>
                    </label>
                    <Input placeholder="+86 / +1 / +81..." />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium mb-1.5 text-[#0E2344] dark:text-white">
                      Email <span className="text-muted-foreground text-xs">邮箱</span> *
                    </label>
                    <Input type="email" placeholder="your@company.com" />
                  </div>
                </div>

                {/* Application */}
                <div className="border-t pt-6">
                  <h4 className="text-sm font-semibold text-[#0E2344] dark:text-white mb-4">
                    Application Requirements · 应用需求
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1.5 text-[#0E2344] dark:text-white">
                        Industry <span className="text-muted-foreground text-xs">行业</span> *
                      </label>
                      <Input placeholder="e.g. Semiconductor, EV, Power Distribution" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1.5 text-[#0E2344] dark:text-white">
                        Application <span className="text-muted-foreground text-xs">应用场景</span>
                      </label>
                      <Input placeholder="e.g. CVD chamber, battery pack, switchgear" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1.5 text-[#0E2344] dark:text-white">
                        Current Requirement <span className="text-muted-foreground text-xs">电流要求</span> *
                      </label>
                      <Input placeholder="e.g. 500A per pole" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1.5 text-[#0E2344] dark:text-white">
                        Voltage <span className="text-muted-foreground text-xs">电压</span>
                      </label>
                      <Input placeholder="e.g. AC600V, DC1000V" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1.5 text-[#0E2344] dark:text-white">
                        Operating Temperature <span className="text-muted-foreground text-xs">工作温度</span>
                      </label>
                      <Input placeholder="e.g. -40°C to +200°C" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1.5 text-[#0E2344] dark:text-white">
                        Number of Poles <span className="text-muted-foreground text-xs">极数</span>
                      </label>
                      <Input placeholder="e.g. 3 power + 8 signal" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1.5 text-[#0E2344] dark:text-white">
                        Environment <span className="text-muted-foreground text-xs">使用环境</span>
                      </label>
                      <Input placeholder="e.g. Vacuum, high humidity, corrosive gas" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1.5 text-[#0E2344] dark:text-white">
                        Mating Cycles <span className="text-muted-foreground text-xs">插拔次数</span>
                      </label>
                      <Input placeholder="e.g. 10,000 cycles" />
                    </div>
                  </div>
                </div>

                {/* Checkboxes */}
                <div className="border-t pt-6">
                  <h4 className="text-sm font-semibold text-[#0E2344] dark:text-white mb-4">
                    Special Requirements · 特殊要求
                  </h4>
                  <div className="flex flex-wrap gap-3">
                    {[
                      { id: 'high-current', label: 'High Current', zh: '大电流' },
                      { id: 'high-temp', label: 'High Temperature', zh: '耐高温' },
                      { id: 'vacuum', label: 'Vacuum Environment', zh: '真空环境' },
                      { id: 'testing', label: 'Testing / Inspection', zh: '测试检测' },
                      { id: 'custom-shape', label: 'Custom Shape / Size', zh: '定制形状/尺寸' },
                      { id: 'waterproof', label: 'Waterproof / IP Rated', zh: '防水/防护等级' },
                    ].map((item) => (
                      <label
                        key={item.id}
                        className="flex items-center gap-2 px-4 py-2 rounded-full border border-border hover:border-[#2F80ED]/30 cursor-pointer transition-colors text-sm"
                      >
                        <Checkbox id={item.id} />
                        <span className="text-[#0E2344] dark:text-white">{item.label}</span>
                        <span className="text-xs text-muted-foreground">{item.zh}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Notes */}
                <div className="border-t pt-6">
                  <label className="block text-sm font-medium mb-1.5 text-[#0E2344] dark:text-white">
                    Additional Notes / Drawings <span className="text-muted-foreground text-xs">补充说明/图纸</span>
                  </label>
                  <Textarea
                    placeholder="Describe your application in detail. Include any specific requirements for current, temperature, environment, space constraints, mating cycles, or attach reference drawings."
                    className="min-h-[120px]"
                  />
                </div>

                {/* Submit */}
                <div className="pt-4">
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full sm:w-auto bg-[#0E2344] hover:bg-[#2F80ED] dark:bg-[#2F80ED] dark:hover:bg-[#4D9FFF] rounded-xl px-8 py-6 text-base font-semibold transition-all duration-300 group"
                  >
                    <Send className="mr-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    Request Engineering Consultation
                  </Button>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </SectionWrapper>
    </>
  )
}
