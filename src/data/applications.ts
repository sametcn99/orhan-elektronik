import { descriptions, type PhotoId, pathFor } from './gallery'
import { services } from './serviceCards'

const examples = {
  servis: 'Priz test cihazıyla bağlantı kontrolü',
  enerji: 'Termal kamerayla elektrik panosunun incelenmesi',
  bakim: 'Elektronik devre kartında lehim çalışması',
  diafon: 'Taş cepheye monte edilmiş kameralı diafon',
  kablolama: 'Dağıtım paneline bağlanmış ağ kabloları',
}

type Example = keyof typeof examples
export type ApplicationPhoto = {
  id: PhotoId | Example
  src: string
  alt: string
  width: number
  height: number
  representative: boolean
}

// Intrinsic dimensions, in archive ID order, keep the thumbnail layout stable as images load.
const dimensions = [
  [608, 446],
  [608, 446],
  [608, 446],
  [608, 446],
  [603, 439],
  [602, 437],
  [604, 440],
  [746, 544],
  [795, 580],
  [609, 447],
  [610, 449],
  [611, 450],
  [609, 447],
  [1080, 1346],
  [1080, 1346],
  [1080, 1346],
  [1080, 1346],
  [1080, 1346],
  [1080, 810],
  [1080, 815],
  [1080, 812],
  [1080, 1349],
  [1080, 1349],
  [1080, 1080],
  [1080, 1079],
  [1080, 1079],
  [1080, 1079],
  [1080, 1079],
  [1080, 1079],
  [1080, 1079],
  [1080, 1080],
  [1080, 1350],
  [1080, 1350],
  [1080, 1350],
  [1080, 1350],
  [1080, 1350],
  [1080, 1346],
  [1080, 1350],
  [1080, 814],
  [1080, 814],
  [719, 507],
  [1080, 761],
  [876, 617],
  [1080, 762],
  [1080, 762],
  [1080, 761],
  [876, 617],
  [1080, 761],
  [634, 447],
  [1080, 1080],
  [1080, 1080],
  [1080, 1080],
  [1080, 1346],
  [1080, 1346],
  [1080, 1346],
  [1080, 1346],
  [1080, 1350],
  [1080, 1350],
  [1080, 1350],
  [1080, 1346],
  [1080, 1346],
  [1080, 1346],
  [1080, 1350],
  [1080, 1350],
  [1080, 1346],
  [1080, 1350],
  [1080, 1350],
  [1080, 1350],
  [1080, 1350],
  [1080, 1350],
  [1080, 1350],
  [1080, 1350],
  [1080, 1350],
  [1080, 1350],
  [1080, 1350],
  [1080, 1350],
  [1080, 1350],
  [1080, 1350],
  [1080, 1350],
  [1080, 1350],
  [1080, 1350],
  [1080, 1350],
  [1080, 810],
  [1080, 1080],
  [1080, 1350],
  [1080, 1350],
] as const
const archive = (Object.keys(descriptions).map(Number) as PhotoId[]).map(
  (id): ApplicationPhoto => {
    const [width, height] = dimensions[id - 1]
    return {
      id,
      src: pathFor(id),
      alt: descriptions[id],
      width,
      height,
      representative: false,
    }
  },
)
const illustrations = (Object.keys(examples) as Example[]).map(
  (id): ApplicationPhoto => ({
    id,
    src: `/uygulamalar/${id}.webp`,
    alt: examples[id],
    width: 1536,
    height: 1024,
    representative: true,
  }),
)

// The first entry is the cover. Unclassified work remains in the full archive.
const groups: Record<string, (PhotoId | Example)[]> = {
  'garantili-servis': ['servis'],
  'bakim-ve-tamir': ['bakim'],
  'guvenlik-sistemleri': [38, 14, 15, 17, 18, 21, 33, 34, 35, 66, 67, 68],
  'akilli-bina-otomasyonu-knx': [51, 50, 52],
  'uydu-ve-iptv': [19, 37, 20],
  'anahtar-priz-ve-aydinlatma': [
    6, 30, 43, 70, 8, 1, 2, 3, 4, 5, 7, 9, 10, 11, 12, 13, 16, 22, 23, 25, 26,
    27, 28, 29, 31, 39, 40, 41, 42, 44, 45, 46, 47, 48, 49, 53, 54, 55, 56, 57,
    58, 59, 60, 61, 62, 63, 64, 65, 69, 71, 72, 73, 74, 80, 85, 86,
  ],
  'enerji-verimliligi-danismanlik': ['enerji'],
  'interkom-ve-diafon': ['diafon'],
  'elektrik-panolar-ve-salt': [24, 36, 76, 77, 78, 79],
  'yapisal-kablolama-ve-altyapi': ['kablolama'],
}
const all = [...archive, ...illustrations]
const byId = new Map(all.map((photo) => [photo.id, photo]))
export const categories = services.map(({ slug, cardTitle }) => ({
  slug,
  title: cardTitle,
  photos: groups[slug].map((id) => {
    const photo = byId.get(id)
    if (!photo) throw new Error(`Eksik uygulama görseli ${id}`)
    return photo
  }),
}))
export const fullArchive = { slug: 'all', title: 'Tüm görseller', photos: all }
export type Category = typeof fullArchive
