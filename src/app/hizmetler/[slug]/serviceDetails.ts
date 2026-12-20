import type { Service } from '@/data/constants'
import type { PhotoId } from '@/data/gallery'

type ServiceDetails = {
  seoTitle: string
  seoDescription: string
  example?: string
  galleryPhoto: PhotoId
  related: [string, string, string]
  imageAlt: string
  assessment: string
  question: string
  answer: string
}

const details: Record<string, ServiceDetails> = {
  'garantili-servis': {
    seoTitle: 'Garantili elektronik servis ve arıza tespiti · Orhan Elektrik',
    seoDescription:
      'Elektronik cihazınızın arızasını tespit ediyor, onarım ve parça seçeneklerini açıklıyoruz. Teslimde servis raporunu ve garanti kapsamını inceleyin.',
    galleryPhoto: 36,
    related: [
      'bakim-ve-tamir',
      'elektrik-panolar-ve-salt',
      'guvenlik-sistemleri',
    ],
    imageAlt: 'Priz test cihazıyla bağlantı kontrolü',
    assessment:
      'Cihazın marka ve modelini, arızanın belirtilerini ve varsa önceki servis kayıtlarını inceliyoruz. Ölçüm sonuçlarına göre onarım veya parça değişimi ihtiyacını belirliyoruz.',
    question: 'Onarımdan sonra hangi belgeleri alacağım?',
    answer:
      'Servis raporunda arızayı, ölçüm sonuçlarını ve yapılan işlemleri görebilirsiniz. Cihazı teslim ederken garanti kapsamını açıklıyoruz.',
  },
  'bakim-ve-tamir': {
    seoTitle: 'Ankara’da elektrik ve elektronik bakım ve onarım',
    seoDescription:
      'Ankara’da elektrik tesisatını ve elektronik kartları kontrol ediyor, arızaya göre yerinde ya da Çankaya’daki atölyemizde bakım ve onarım yapıyoruz.',
    galleryPhoto: 32,
    related: [
      'garantili-servis',
      'elektrik-panolar-ve-salt',
      'yapisal-kablolama-ve-altyapi',
    ],
    imageAlt: 'Elektronik devre kartı üzerinde lehim çalışması',
    assessment:
      'Arızanın ne zaman ve hangi koşullarda ortaya çıktığını soruyoruz. Bağlantıları, kart bileşenlerini ve ölçüm sonuçlarını inceleyerek sonraki adımları belirliyoruz.',
    question: 'Arızalı kartın tamamını değiştirmek gerekir mi?',
    answer:
      'Kart üzerindeki parçaları ayrı ayrı test ediyoruz. Arızalı parça değiştirilebiliyorsa kartı onarıp işlev testlerini tekrarlıyoruz.',
  },
  'guvenlik-sistemleri': {
    seoTitle: 'Ankara kamera ve alarm sistemi kurulumu · Orhan Elektrik',
    seoDescription:
      'Ankara’da ev ve iş yerleri için kamera ve alarm sistemleri kuruyoruz. Keşif, kayıt altyapısı ve bakım seçenekleri için Orhan Elektrik’e ulaşın.',
    example:
      'Arşivdeki kubbe kameranın görüş alanı montaj açısına bağlıdır. Benzer bir kurulumda önce kapsanacak alanı belirliyor, ardından kayıt görüntüsünden açıyı kontrol ediyoruz.',
    galleryPhoto: 38,
    related: [
      'interkom-ve-diafon',
      'yapisal-kablolama-ve-altyapi',
      'akilli-bina-otomasyonu-knx',
    ],
    imageAlt: 'Ahşap tavandaki kubbe tipi kamera',
    assessment:
      'İzlemek istediğiniz alanları, görüş açılarını, ışık koşullarını ve ağ altyapısını inceliyoruz. Kayıtları ne kadar süre saklamak istediğinize göre depolama kapasitesini hesaplıyoruz.',
    question: 'Kameraları telefonumdan izleyebilir miyim?',
    answer:
      'Uzaktan izlemeyi destekleyen sistemlerde mobil uygulamayı kuruyor, kullanıcıların erişim yetkilerini ve bildirim tercihlerini ayarlıyoruz.',
  },
  'akilli-bina-otomasyonu-knx': {
    seoTitle: 'KNX akıllı bina otomasyonu ve devreye alma',
    seoDescription:
      'KNX ile aydınlatma, perde ve iklimlendirmeyi birlikte yönetin. Mevcut tesisatın uygunluğunu inceliyor, senaryoları programlayıp sistemi devreye alıyoruz.',
    example:
      'Fotoğraftaki duvar paneli, farklı bina işlevlerini tek noktadan yönetmeye örnek. Böyle bir paneli devreye alırken her komutu bağlı cihazda ayrı ayrı deniyoruz.',
    galleryPhoto: 50,
    related: [
      'anahtar-priz-ve-aydinlatma',
      'enerji-verimliligi-danismanlik',
      'guvenlik-sistemleri',
    ],
    imageAlt: 'Tavan aydınlatması ve sarkıt lambalar bulunan bir oturma odası',
    assessment:
      'Odaların kullanımını, kontrol etmek istediğiniz cihazları ve mevcut kablo hatlarını inceliyoruz. Duvar panelinden veya telefondan yönetmek istediğiniz işlevleri birlikte belirliyoruz.',
    question: 'Tek bir komutla ışıkları ve perdeleri yönetebilir miyim?',
    answer:
      'KNX ile uyumlu cihazlarda aydınlatmayı, perdeleri ve iklimlendirmeyi aynı senaryoda birleştirebiliyoruz. Bu senaryoyu bir tuşa veya saate bağlayabiliyoruz.',
  },
  'uydu-ve-iptv': {
    seoTitle: 'Ankara uydu ve IPTV kurulumu · Bina ve otel sistemleri',
    seoDescription:
      'Ankara’da bireysel uydu, apartmanlar için merkezi dağıtım ve oteller için IPTV sistemleri kuruyor, sinyal seviyelerini kontrol ediyoruz.',
    example:
      'Fotoğrafta iki çanak anten görülüyor. Birden fazla uyduyu izlemek isteyen kullanıcılar için antenleri ayrı ayrı ayarlıyor, dağıtım sonunda her iki sinyali de ölçüyoruz.',
    galleryPhoto: 19,
    related: [
      'yapisal-kablolama-ve-altyapi',
      'bakim-ve-tamir',
      'garantili-servis',
    ],
    imageAlt: 'Gün batımında bir çatıda kurulu uydu anteni',
    assessment:
      'Antenin konumunu, kablo güzergâhını ve sinyal seviyesini inceliyoruz. Daire veya oda sayısına göre dağıtım noktalarını belirliyoruz.',
    question: 'Otelde farklı odalara farklı kanallar tanımlanabilir mi?',
    answer:
      'IPTV sisteminde kanalları merkezden yönetebiliyor ve oda bazında erişim yetkisi tanımlayabiliyoruz.',
  },
  'anahtar-priz-ve-aydinlatma': {
    seoTitle: 'Ankara priz, anahtar ve aydınlatma montajı',
    seoDescription:
      'Ankara’da ev ve iş yerleri için priz, anahtar ve aydınlatma montajı yapıyoruz. Bağlantı noktalarını ve aydınlatma ihtiyaçlarını birlikte planlayalım.',
    example:
      'Bahçe duvarındaki armatürler yürüyüş yolunun sınırını aydınlatıyor. Benzer bir alanda ışık dağılımına göre aralıkları belirleyip bağlantıları ve çalışma düzenini kontrol ediyoruz.',
    galleryPhoto: 6,
    related: [
      'akilli-bina-otomasyonu-knx',
      'enerji-verimliligi-danismanlik',
      'elektrik-panolar-ve-salt',
    ],
    imageAlt: 'Bahçeye açılan odadaki üç hasır sarkıt',
    assessment:
      'Anahtar ve priz konumlarını, mevcut devreleri ve her alanın ışık ihtiyacını inceliyoruz. Kullanımınıza uygun armatür, sensör ve anahtar seçeneklerini belirliyoruz.',
    question: 'Işıklar hareketle veya belirli bir saatte açılabilir mi?',
    answer:
      'Hareket sensörüyle geçiş alanlarını aydınlatabiliyor, zamanlayıcıyla ışıkların açılıp kapanacağı saatleri ayarlayabiliyoruz.',
  },
  'enerji-verimliligi-danismanlik': {
    seoTitle: 'Elektrik tüketimi ölçümü ve enerji verimliliği danışmanlığı',
    seoDescription:
      'Elektrik tüketiminizi ölçüyor, kayıpları ve tasarruf fırsatlarını belirliyoruz. Ölçüm sonuçlarını ve öncelikli iyileştirmeleri raporla sunuyoruz.',
    galleryPhoto: 23,
    related: [
      'akilli-bina-otomasyonu-knx',
      'elektrik-panolar-ve-salt',
      'anahtar-priz-ve-aydinlatma',
    ],
    imageAlt: 'Termal kamera ile elektrik panosunu inceleyen teknisyen',
    assessment:
      'İşletmenin tüketimini, güç faktörünü ve harmonik değerlerini ölçüyoruz. Çalışma saatlerini ve hangi ekipmanların ne kadar enerji kullandığını değerlendiriyoruz.',
    question: 'Önerilen değişikliklerin maliyeti ne zaman geri döner?',
    answer:
      'Geri ödeme süresi tüketim verilerine ve yatırım maliyetine bağlıdır. Önerilen uygulamaların tahmini tasarrufunu ve geri ödeme süresini raporda karşılaştırıyoruz.',
  },
  'interkom-ve-diafon': {
    seoTitle: 'Ankara görüntülü diyafon ve interkom kurulumu',
    seoDescription:
      'Ankara’da apartman ve iş yerleri için görüntülü diyafon ve interkom kuruyoruz. Mevcut kabloları kontrol edip uygun sistemi seçmenize yardımcı oluyoruz.',
    galleryPhoto: 75,
    related: [
      'guvenlik-sistemleri',
      'akilli-bina-otomasyonu-knx',
      'yapisal-kablolama-ve-altyapi',
    ],
    imageAlt: 'Bina girişindeki taş duvara monte edilmiş görüntülü diafon',
    assessment:
      'Bina girişlerini, daire sayısını, kablo hatlarını ve besleme noktalarını inceliyoruz. İç ünite ve giriş paneli seçeneklerini mevcut altyapıya göre değerlendiriyoruz.',
    question: 'Diafonu kartlı geçiş sistemiyle birlikte kullanabilir miyiz?',
    answer:
      'Uyumlu giriş panellerinde diafonu kartlı geçiş ve otomatik kapı sistemiyle birlikte çalışacak şekilde kurabiliyoruz.',
  },
  'elektrik-panolar-ve-salt': {
    seoTitle: 'Elektrik panosu ve şalt sistemleri · Ankara',
    seoDescription:
      'Ankara’da yeni pano kurulumu ve mevcut panoların yenilenmesi için yük hesabı, şalt malzemesi seçimi, montaj ve kontrol hizmeti veriyoruz.',
    example:
      'Arşiv fotoğrafında üç pano yan yana yer alıyor. Birden fazla panonun bulunduğu tesislerde bakım sırasında doğru devreyi bulabilmek için hatları etiketleyip şemayla karşılaştırıyoruz.',
    galleryPhoto: 76,
    related: [
      'yapisal-kablolama-ve-altyapi',
      'enerji-verimliligi-danismanlik',
      'bakim-ve-tamir',
    ],
    imageAlt: 'Dağıtım panosunda sigortalar ve bağlantı kabloları',
    assessment:
      'Mevcut yükleri, hatları, koruma cihazlarını ve pano içindeki alanı inceliyoruz. Yeni cihazların güç ihtiyacını da hesaba katıyoruz.',
    question: 'Mevcut panonun kapasitesi artırılabilir mi?',
    answer:
      'Yük hesabı ve koruma analizleri sonucunda mevcut panonun yenilenip yenilenemeyeceğini belirliyor, değişmesi gereken ekipmanları listeliyoruz.',
  },
  'yapisal-kablolama-ve-altyapi': {
    seoTitle: 'Ankara yapısal kablolama ve ağ altyapısı',
    seoDescription:
      'Ankara’da bakır ve fiber ağ altyapısını planlıyor, veri hatlarını döşüyoruz. Etiketli bağlantıları, hat testlerini ve bağlantı şemasını birlikte teslim ediyoruz.',
    galleryPhoto: 37,
    related: ['guvenlik-sistemleri', 'uydu-ve-iptv', 'interkom-ve-diafon'],
    imageAlt: 'Ağ cihazına bağlı mavi ve turuncu veri kabloları',
    assessment:
      'Veri, telefon ve kamera bağlantılarının yerlerini, hat uzunluklarını ve ağ kabininin yerini inceliyoruz. Ağın kapasitesine göre bakır ve fiber hatları planlıyoruz.',
    question: 'Hangi prizin hangi hatta bağlı olduğunu nasıl anlayacağız?',
    answer:
      'Prizleri ve dağıtım panelindeki uçları aynı plana göre etiketliyor, bağlantı şemasını hatların test sonuçlarıyla birlikte teslim ediyoruz.',
  },
}

export function getServiceDetails(service: Service) {
  const detail = details[service.slug]
  const faqs = [
    ...(detail?.example
      ? [
          {
            question: 'Fotoğraftaki uygulamada nelere dikkat edilmeli?',
            answer: detail.example,
          },
        ]
      : []),
    ...(detail
      ? [
          { question: detail.question, answer: detail.answer },
          {
            question: 'İlk incelemede neleri kontrol ediyorsunuz?',
            answer: detail.assessment,
          },
        ]
      : []),
    {
      question: 'Bu hizmet neleri kapsıyor?',
      answer: service.summary || service.description,
    },
    {
      question: 'Fiyat teklifi nasıl hazırlanıyor?',
      answer:
        'Talebinizi telefonla veya WhatsApp üzerinden dinliyoruz. İncelemenin ardından gereken malzemeleri, yapılacak işleri ve fiyat teklifini sizinle paylaşıyoruz.',
    },
    {
      question: 'Ankara’nın hangi ilçelerinde çalışıyorsunuz?',
      answer:
        'Çankaya’daki atölyemizden Ankara’nın tüm ilçelerine hizmet veriyoruz. İşin kapsamına göre yerinde veya atölyede çalışıyoruz.',
    },
    {
      question: 'Ankara dışındayım. Bulunduğum şehirde hizmet alabilir miyim?',
      answer:
        'Evet, Türkiye’nin farklı illerinde de projeler üstleniyoruz. Şehrinizi ve ihtiyacınızı paylaşın, işin kapsamına göre takvimi birlikte planlayalım.',
    },
  ]

  return { ...detail, faqs }
}
