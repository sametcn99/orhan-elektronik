import { businessInfo } from '@/config/site'
export const contactInfo = {
  address: `${businessInfo.address.streetAddress} ${businessInfo.address.addressLocality}/${businessInfo.address.addressRegion}`,
  phone: businessInfo.telephone,
  tel: `tel:${businessInfo.telephone.replaceAll(' ', '')}`,
  whatsapp: `https://wa.me/${businessInfo.telephone.replace(/\D/g, '')}`,
}

export const HEADER_HEIGHT = 72

export type SectionIds = {
  hero: string
  services: string
  gallery: string
  brands: string
  instagram: string
  contact: string
}

export const sectionIds: SectionIds = {
  hero: 'ana-sayfa',
  services: 'hizmetlerimiz',
  gallery: 'galeri',
  brands: 'markalar',
  instagram: 'instagram',
  contact: 'iletisim',
}

export type SubService = {
  title: string
  description: string
  outcomes: string[]
}

export type Service = {
  slug: string
  title: string
  description: string
  summary?: string
  cardTitle: string
  image: string
  highlights: string[]
  subServices: SubService[]
}
