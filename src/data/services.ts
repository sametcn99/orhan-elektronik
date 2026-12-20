import type { Service } from './constants'
import { cards } from './serviceCards'

export const services: Service[] = [
  {
    ...cards['garantili-servis'],
    title: 'Garantili Servis',
    description:
      'Cihazın arızasını ölçümle belirler, garanti kapsamında yapılabilecek işlemleri açıklarız. Onarım tamamlandığında cihazı test eder ve yapılan işlemleri servis raporuna kaydederiz.',
    summary: 'Arıza tespiti, garanti kapsamı ve onarım sonrası testler.',
    highlights: [
      'Garanti kapsamının kontrolü',
      'Orijinal yedek parçayla onarım',
      'Yerinde ve atölyede test',
    ],
    subServices: [
      {
        title: 'Arıza tespiti ve raporlama',
        description:
          'Cihazı test eder, arızaya hangi parçanın yol açtığını gösteririz.',
        outcomes: [
          'Ölçüm sonuçları',
          'Fotoğraflı servis raporu',
          'Onarım planı ve tahmini süre',
        ],
      },
      {
        title: 'Garanti kapsamında onarım',
        description:
          'Arızalı parçayı değiştirir, cihazı üreticinin belirttiği değerlere göre ayarlarız.',
        outcomes: [
          'Değişen parçaların kaydı',
          'İşlev ve güvenlik testleri',
          'Garanti kapsamı ve süresi',
        ],
      },
      {
        title: 'Yerinde destek ve devreye alma',
        description:
          'Onarılan cihazı kullanıldığı yerde çalıştırır ve ayarlarını gösteririz.',
        outcomes: [
          'Yedekleme seçenekleri',
          'Geçici çözüm planı',
          'Teslim tutanağı',
        ],
      },
    ],
  },
  {
    ...cards['bakim-ve-tamir'],
    title: 'Bakım ve Tamir Servisi',
    description:
      'Arızanın kaynağını belirlemek için cihazı ve bağlantılarını kontrol ederiz. Gerektiğinde kartı onarır, değişen parçaları test eder ve kullanım koşullarına uygun bir bakım takvimi hazırlarız.',
    summary:
      'Periyodik kontrol, elektronik kart tamiri ve yerinde arıza tespiti.',
    highlights: [
      'Düzenli bakım ve arıza takibi',
      'Elektronik kart ve lehim onarımı',
      'Termal kamerayla ısı kontrolü',
    ],
    subServices: [
      {
        title: 'Önleyici bakım',
        description:
          'Cihazı temizler, ayarlarını ve bağlantılarını düzenli olarak kontrol ederiz.',
        outcomes: [
          'Bakım takvimi ve kontrol raporu',
          'Isı, ses ve titreşim ölçümleri',
          'Şarj ve yalıtım kontrolleri',
        ],
      },
      {
        title: 'Elektronik kart onarımı',
        description:
          'Baskılı devre kartında (PCB) arızalı parçayı bulur ve değiştiririz.',
        outcomes: [
          'BGA ve SMD parça değişimi',
          'Güvenlik ve çalışma testleri',
          'Yazılım güncellemesi ve kalibrasyon',
        ],
      },
      {
        title: 'Yerinde onarım ve devreye alma',
        description:
          'Arızayı yerinde inceler, onarımın ardından sistemi yeniden çalıştırırız.',
        outcomes: ['Bağlantı kontrolü', 'Yedekleme planı', 'Kullanıcı eğitimi'],
      },
    ],
  },
  {
    ...cards['guvenlik-sistemleri'],
    title: 'Güvenlik Sistemleri',
    description:
      'Ev ve iş yerlerinde girişleri, görüş alanlarını ve aydınlatmayı inceleyerek kamera yerlerini belirleriz. Alarm, kayıt ve uzaktan izlemeyi birlikte kurar, bildirimleri ihtiyacınıza göre ayarlarız.',
    summary: 'Kamera, alarm, uzaktan izleme ve kayıt sistemleri.',
    highlights: [
      '4K IP kamera ve NVR ile kayıt',
      'Plaka tanıma ve termal görüntüleme',
      'Merkezden ve telefondan izleme',
    ],
    subServices: [
      {
        title: 'Kamera yerleşimi ve ağ planı',
        description:
          'İzlemek istediğiniz alanlara göre kamera açılarını ve ağ kapasitesini belirleriz.',
        outcomes: [
          'Görüş alanı ve ışık ölçümleri',
          'PoE ve UPS kapasite hesabı',
          'Uzaktan erişim planı',
        ],
      },
      {
        title: 'Kamera ve alarm kurulumu',
        description:
          'CCTV kameralarını monte eder, alarm ve kartlı geçiş sistemlerine bağlarız.',
        outcomes: [
          'Kablo ve ağ bağlantıları',
          'Telefonda bildirim ayarları',
          'Kullanıcı erişim yetkileri',
        ],
      },
      {
        title: 'Görüntü analizi ve kayıt',
        description:
          'Görüntü analizini (VCA) bildirim almak istediğiniz olaylara göre ayarlarız.',
        outcomes: [
          'Plaka tanıma ve yüz doğrulama',
          'Kayıt saklama süresi',
          'Kayıtları izleme eğitimi',
        ],
      },
    ],
  },
  {
    ...cards['akilli-bina-otomasyonu-knx'],
    title: 'Akıllı Bina Otomasyonu (KNX)',
    description:
      'Aydınlatma, ısıtma, soğutma ve perdeleri KNX üzerinden tek noktadan yönetmenizi sağlarız. Odalara göre gündüz, gece veya evden çıkış senaryoları hazırlar, kontrolleri birlikte deneriz.',
    summary: 'Işık, sıcaklık ve perdeler için birbiriyle uyumlu kontroller.',
    highlights: [
      'Duvar paneli ve telefonla kontrol',
      'Işık, iklimlendirme ve perde otomasyonu',
      'Enerji tüketimi raporları',
    ],
    subServices: [
      {
        title: 'Oda senaryoları',
        description:
          'Işıkların, perdelerin ve ısıtmanın gün içinde nasıl çalışacağını birlikte seçeriz.',
        outcomes: [
          'Açılış ve kapanış saatleri',
          'Her oda için sıcaklık ayarı',
          'Panel ve uygulama kontrolleri',
        ],
      },
      {
        title: 'KNX cihazları ve hat planı',
        description:
          'Odalardaki cihazların güç ihtiyacını hesaplar, bağlanacakları hatları belirleriz.',
        outcomes: [
          'Cihaz adresleri',
          'KNX kablo ve besleme planı',
          'Yedek hat seçenekleri',
        ],
      },
      {
        title: 'Devreye alma ve eğitim',
        description:
          'Sistemi ETS ile programlar, ayarları nasıl değiştireceğinizi gösteririz.',
        outcomes: [
          'İşlev testi raporu',
          'Kullanım belgeleri',
          'Proje dosyasının yedeği',
        ],
      },
    ],
  },
  {
    ...cards['uydu-ve-iptv'],
    title: 'Uydu ve IPTV Çözümleri',
    description:
      'Konut, site ve otellerde yayın alacak noktaları belirler, uydu ve IPTV altyapısını planlarız. Kablo güzergâhını, dağıtım ekipmanını ve sinyal seviyesini her odada kontrol ederiz.',
    summary: 'Merkezi uydu, televizyon dağıtımı ve oda bağlantıları.',
    highlights: [
      'Merkezi uydu ve yayın dağıtımı',
      'Sinyal dengeleme ve parazit kontrolü',
      'Otel ve sitelerde çoklu bağlantı',
    ],
    subServices: [
      {
        title: 'Anten ve dağıtım planı',
        description:
          'Antenin yerini ve her daireye ulaşacak kabloların güzergâhını belirleriz.',
        outcomes: [
          'Yayın merkezi (headend) seçimi',
          'Sinyal-gürültü oranı (SNR) hesabı',
          'Koaksiyel ve fiber hat planı',
        ],
      },
      {
        title: 'Kurulum ve sinyal ayarı',
        description:
          'Her çıkışta sinyal gücünü ölçer, dağıtım ekipmanını buna göre ayarlarız.',
        outcomes: [
          'LNB ve multiswitch ayarları',
          'Yayın kalitesi ölçümleri (MER/BER)',
          'Kanal sıralaması',
        ],
      },
      {
        title: 'Odalara IPTV bağlantısı',
        description:
          'IPTV sunucusunu kurar, oda ve dairelerdeki alıcıları ağa bağlarız.',
        outcomes: [
          'Odaya göre kanal erişimi',
          'Otel yazılımına (PMS) bağlantı seçeneği',
          'Merkezden yayın yönetimi',
        ],
      },
    ],
  },
  {
    ...cards['anahtar-priz-ve-aydinlatma'],
    title: 'Anahtar-Priz ve Aydınlatma',
    description:
      'Mekânın kullanımına göre prizleri, anahtarları ve aydınlatma noktalarını yerleştiririz. Işık seviyesini ayarlayan sistemleri, hareket sensörlerini ve acil aydınlatmayı kurup test ederiz.',
    summary: 'İç ve dış mekân aydınlatması, prizler ve ışık kontrolü.',
    highlights: [
      'Standart ve akıllı anahtar seçenekleri',
      'Priz montajı ve sensör ayarları',
      'Acil durum ve yönlendirme aydınlatması',
    ],
    subServices: [
      {
        title: 'Keşif ve ürün seçimi',
        description:
          'Odanın kullanımına göre anahtar ve prizlerin yerini ve modelini birlikte seçeriz.',
        outcomes: [
          'Renk ve mekanizma seçenekleri',
          'Uyumlu çerçeve ve aksesuarlar',
          'Yönetmeliğe uygunluk kontrolü',
        ],
      },
      {
        title: 'Montaj ve ışık ayarı',
        description:
          'Anahtar ve prizleri takar, ışık seviyesini ve sensörleri ayarlarız.',
        outcomes: [
          'Hat ve topraklama bağlantıları',
          'Dimmer ve hareket sensörü ayarları',
          'Acil aydınlatma testi',
        ],
      },
      {
        title: 'Akıllı aydınlatma',
        description:
          'Işıkların hangi saatlerde ve hangi parlaklıkta yanacağını programlarız.',
        outcomes: [
          'Odalara göre ışık ayarları',
          'Mobil uygulama veya KNX bağlantısı',
          'Enerji tasarrufu önerileri',
        ],
      },
    ],
  },
  {
    ...cards['enerji-verimliligi-danismanlik'],
    title: 'Enerji Verimliliği ve Danışmanlık',
    description:
      'Elektrik tüketiminizi farklı kullanım saatlerinde ölçer, kayıpların nerede oluştuğunu inceleriz. Aydınlatma, ekipman ve kompanzasyon için uygulanabilir iyileştirmeleri öncelik sırasıyla paylaşırız.',
    summary: 'Tüketim ölçümü, güç kalitesi ve tasarruf önerileri.',
    highlights: [
      'Harmonik ve güç kalitesi ölçümü',
      'Kompanzasyon panosu kontrolü',
      'Tasarruf ve geri ödeme hesabı',
    ],
    subServices: [
      {
        title: 'Elektrik tüketimi ve güç kalitesi',
        description:
          'İşletmenizin tüketimini ve güç faktörünü farklı saatlerde ölçeriz.',
        outcomes: [
          'Dönemsel tüketim raporu',
          'Harmonik bozulma (THD) analizi',
          'Reaktif enerji bedeli riski',
        ],
      },
      {
        title: 'Kompanzasyon ayarları',
        description:
          'Panodaki kondansatörleri ve kademe ayarlarını tesisin yüküne göre değerlendiririz.',
        outcomes: [
          'Kapasite ve kademe hesabı',
          'Filtreli veya filtresiz sistem seçimi',
          'Uzaktan izleme bağlantısı',
        ],
      },
      {
        title: 'Tasarruf planı',
        description:
          'Her değişikliğin tahmini maliyetini ve sağlayacağı tasarrufu karşılaştırırız.',
        outcomes: [
          'LED ve otomasyon önerileri',
          'Tahmini geri ödeme süresi',
          'Tüketim takip çizelgesi',
        ],
      },
    ],
  },
  {
    ...cards['interkom-ve-diafon'],
    title: 'İnterkom ve Diafon Sistemleri',
    description:
      'Giriş kapıları ile daireler arasındaki mevcut hatları kontrol ederiz. Sesli veya görüntülü diafonu kurar, kapı açma ve mobil erişim işlevlerini her bağlantı noktasında deneriz.',
    summary: 'Görüntülü görüşme, kapı kontrolü ve bina içi iletişim.',
    highlights: [
      'IP ve analog diafon seçenekleri',
      'Kartlı geçiş ve kapı kontrolü',
      'Mobil erişim ve görüntü kaydı',
    ],
    subServices: [
      {
        title: 'Diafon seçimi ve yerleşimi',
        description:
          'Giriş panelini ve daire içi üniteleri mevcut kablo tesisatına göre seçeriz.',
        outcomes: [
          'Panel ve ekran konumları',
          'Kablo ve besleme planı',
          'Çağrı ve acil durum ayarları',
        ],
      },
      {
        title: 'Kurulum ve geçiş kontrolü',
        description:
          'Zilleri ilgili dairelerle eşleştirir, diafonu otomatik kapıya bağlarız.',
        outcomes: [
          'RFID kart, şifre ve mobil anahtar',
          'Kamera ve kayıt bağlantısı',
          'Kapı kontrolü eğitimi',
        ],
      },
      {
        title: 'Bakım ve arıza desteği',
        description:
          'Diafonun sesini, görüntüsünü ve kapı açma tuşunu kontrol ederiz.',
        outcomes: [
          'Cihaz yazılımı güncellemesi',
          'Yedek parça temini',
          'Yıllık bakım sözleşmesi seçeneği',
        ],
      },
    ],
  },
  {
    ...cards['elektrik-panolar-ve-salt'],
    title: 'Elektrik Panoları ve Şalt Sistemleri',
    description:
      'Tesisin güç ihtiyacını ve hatlarını inceleyerek elektrik panosunu planlarız. Koruma ve anahtarlama elemanlarını seçer, bağlantıları etiketler ve devreye almadan önce kontrolleri tamamlarız.',
    summary:
      'Pano tasarımı, koruma elemanları ve mevcut tesisatın yenilenmesi.',
    highlights: [
      'TS ve IEC standartlarına göre tasarım',
      'Kademeli koruma ve seçicilik',
      'Isınma ve kısa devre analizi',
    ],
    subServices: [
      {
        title: 'Pano tasarımı',
        description:
          'Tesisin yükünü hesaplar, her hat için uygun koruma cihazını belirleriz.',
        outcomes: [
          'Tek hat şeması ve kablo listesi',
          'Kablo kesiti hesabı',
          'Isı ve havalandırma kontrolü',
        ],
      },
      {
        title: 'Montaj ve devreye alma',
        description:
          'Pano içindeki bağlantıları yapar, her devreyi etiketleyip test ederiz.',
        outcomes: [
          'Termal kamera ölçümleri',
          'Topraklama ve kaçak akım testleri',
          'Bağlantı kayıtları',
        ],
      },
      {
        title: 'Pano ve şalt yenileme',
        description:
          'Yeni cihazların güç ihtiyacına göre panodaki şalt ekipmanını yenileriz.',
        outcomes: [
          'Kapasite artışı ve koruma planı',
          'SCADA ile uzaktan izleme seçeneği',
          'Standartlara uygunluk raporu',
        ],
      },
    ],
  },
  {
    ...cards['yapisal-kablolama-ve-altyapi'],
    title: 'Yapısal Kablolama ve Altyapı',
    description:
      'Veri hatlarının geçeceği yolları ve bağlantı noktalarını belirleriz. Bakır ve fiber kabloları döşer, ağ kabinlerini düzenler, her hattı etiketleyip ölçüm sonuçlarıyla teslim ederiz.',
    summary: 'Bakır ve fiber hatlar, ağ kabinleri ve bağlantı testleri.',
    highlights: [
      'Cat6, Cat7 ve fiber optik hatlar',
      'Ağ kabini ve patch panel kurulumu',
      'Kablo testleri ve sertifikasyon',
    ],
    subServices: [
      {
        title: 'Ağ ve kablo güzergâhı',
        description:
          'Veri, telefon ve kamera hatlarının hangi noktalara ulaşacağını birlikte belirleriz.',
        outcomes: [
          'Ağ kabini ve panel yerleşimi',
          'Fiber omurga ve dağıtım planı',
          'Hat numaralandırma şeması',
        ],
      },
      {
        title: 'Kablo montajı ve sonlandırma',
        description:
          'Bakır ve fiber hatları sonlandırır, bağlantıları tek tek test ederiz.',
        outcomes: [
          'Priz ve patch panel bağlantıları',
          'Kablo tavası düzeni',
          'Fluke sertifikasyon testleri',
        ],
      },
      {
        title: 'Devreye alma ve teslim',
        description:
          'Ağ cihazlarını çalıştırır ve her prizin bağlı olduğu hattı gösteririz.',
        outcomes: [
          'IP adresleri ve VLAN planı',
          'Ağ şeması ve test raporları',
          'Bakım ve kapasite önerileri',
        ],
      },
    ],
  },
]
