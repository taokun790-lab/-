export interface Product {
  id: string
  name: string
  nameZh: string
  description: string
  descriptionZh: string
  image: string
  specs: ProductSpec[]
  category: ProductCategory
  applications: string[]
}

export interface ProductSpec {
  label: string
  labelZh: string
  value: string
}

export type ProductCategory =
  | 'high-current'
  | 'high-temperature'
  | 'vacuum'
  | 'fork-socket'
  | 'rack-panel'
  | 'docking'
  | 'test'

export interface Industry {
  id: string
  name: string
  nameZh: string
  description: string
  descriptionZh: string
  icon: string
  image: string
}

export interface Advantage {
  id: string
  title: string
  titleZh: string
  description: string
  descriptionZh: string
  icon: string
}

export interface TechnologyMaterial {
  name: string
  nameZh: string
  tempRange: string
  properties: string
  propertiesZh: string
}

export interface TimelineMilestone {
  year: string
  title: string
  titleZh: string
  description: string
  descriptionZh: string
}

export interface NavItem {
  label: string
  labelZh: string
  href: string
}

export interface ContactFormData {
  company: string
  name: string
  department: string
  phone: string
  email: string
  industry: string
  application: string
  currentRequirement: string
  voltage: string
  temperature: string
  poles: string
  environment: string
  highCurrent: boolean
  highTemperature: boolean
  vacuum: boolean
  testing: boolean
  customShape: boolean
  additionalNotes: string
}
