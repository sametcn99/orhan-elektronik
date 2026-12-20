import { colors } from './colors'

export const SITE_URL = 'https://orhanelektronikbilgisayar.com'

export const SITE_NAME = 'Orhan Elektrik Elektronik'

export const SITE_DESCRIPTION =
  "Ankara'da profesyonel elektrik ve güvenlik sistemleri. CCTV kamera sistemleri, alarm kurulumu ve bakımı, elektrik altyapı yönetimi ve teknik servis."

export const SITE_KEYWORDS = [
  'Orhan Elektrik Elektronik',
  'Elektrik Servisi Ankara',
  'Ankara Elektrik',
  'CCTV Kamera Sistemleri',
  'Alarm Sistemleri',
  'Elektrik Bakım',
  'Teknik Servis Ankara',
  'Elektrik Altyapı',
  'Elektronik Tamir',
  'Profesyonel Elektrikçi',
  'Ankara Elektrik Hizmetleri',
  'Güvenlik Kamera Kurulumu',
  'Ankara Elektronik Servis',
  'Ankara Alarm Sistemleri',
  'Ankara Elektrikçi',
  'Elektrik ve Güvenlik Çözümleri',
  'Ev ve İş Yeri Güvenliği',
  'KNX Akıllı Bina',
  'Yapısal Kablolama Ankara',
  'Elektrik Pano Ankara',
]

export const businessInfo = {
  name: SITE_NAME,
  url: SITE_URL,
  telephone: '+90 532 574 93 92',
  email: '',
  address: {
    streetAddress: 'Murat Mah. Yavuzevler Sk. 18/C',
    addressLocality: 'Çankaya',
    addressRegion: 'Ankara',
    postalCode: '06690',
    addressCountry: 'TR',
  },
  geo: {
    latitude: '39.9017299',
    longitude: '32.8763315',
  },
  image: `${SITE_URL}/icons/icon-512x512.png`,
  logo: `${SITE_URL}/icons/icon-512x512.png`,
  priceRange: '$$',
  currenciesAccepted: 'TRY',
  paymentAccepted: 'Cash, Credit Card',
  openingHoursSpecification: [
    {
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
      ],
      opens: '08:00',
      closes: '20:00',
    },
  ],
  sameAs: ['https://www.instagram.com/orhan.elektrik.elektronik/'],
  areaServed: [
    { '@type': 'City', name: 'Ankara' },
    { '@type': 'Country', name: 'Türkiye' },
  ],
}

export const SOCIAL_LINKS = {
  instagram: 'https://www.instagram.com/orhan.elektrik.elektronik/',
}

export const THEME_COLOR = colors.night
