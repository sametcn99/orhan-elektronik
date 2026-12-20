import { BreadcrumbJsonLd } from '@/components/seo/JsonLd'
import { DirectionsLink } from '@/components/ui/DirectionsLink'
import { Reveal } from '@/components/ui/Motion'
import { contactInfo } from '@/data/constants'
import styles from './privacy.module.css'

const sections = [
  {
    id: 'sorumlu',
    title: 'Veri sorumlusu',
    content: (
      <p>
        Orhan Elektrik Elektronik olarak, kişisel verilerinizin korunmasına
        büyük önem veriyoruz. 6698 sayılı Kişisel Verilerin Korunması Kanunu
        (KVKK) kapsamında veri sorumlusu sıfatıyla, sizlere ait kişisel verileri
        aşağıda açıklanan çerçevede işlemekteyiz.
      </p>
    ),
  },
  {
    id: 'veriler',
    title: 'Toplanan kişisel veriler',
    content: (
      <>
        <p>
          Hizmetlerimizden faydalanmanız sırasında aşağıdaki kişisel verileriniz
          toplanabilir.
        </p>
        <ul>
          <li>
            Ad, soyad ve iletişim bilgileri (telefon numarası, e-posta adresi)
          </li>
          <li>Hizmet talebi ve proje detayları</li>
          <li>Adres ve lokasyon bilgileri</li>
          <li>
            Web sitesi kullanım verileri (sayfa görüntülemeleri ve etkileşimler)
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'amaclar',
    title: 'Veri işleme amaçları',
    content: (
      <p>
        Kişisel verileriniz hizmet taleplerinizin karşılanması, keşif ve
        fiyatlandırma süreçlerinin yürütülmesi, proje takibi, müşteri
        memnuniyeti değerlendirmesi ve yasal yükümlülüklerin yerine getirilmesi
        amacıyla işlenmektedir.
      </p>
    ),
  },
  {
    id: 'paylasim',
    title: 'Veri paylaşımı',
    content: (
      <>
        <p>
          İletişim sayfasındaki harita, görüntülediğiniz bölgenin sokak ve bina
          verilerini OpenFreeMap üzerinden yükler. Konum izni vermezseniz harita
          işletmenin adresini gösterir.
        </p>
        <p>
          İzin verirseniz tarayıcınız bulunduğunuz konumu bir kez alır ve
          koordinatları üç ondalık basamağa yuvarlar. Sitemiz bu yaklaşık
          başlangıç noktasını araç rotası hesaplamak için{' '}
          <a
            data-umami-event="external_click"
            data-umami-event-location="privacy"
            data-umami-event-destination="osrm"
            href="https://routing.openstreetmap.de/about.html"
          >
            FOSSGIS’in OSRM hizmetine
          </a>{' '}
          iletir. Konumunuzu sitemizde saklamayız. Rota hizmeti isteği kendi
          sunucu kayıtlarında tutar. Konum iznini tarayıcınızın site
          ayarlarından kaldırabilirsiniz.
        </p>
        <p>
          Diğer kişisel verileriniz, açık rızanız olmaksızın üçüncü kişilerle
          paylaşılmaz. Yasal yükümlülükler gereği yetkili kamu kurumlarıyla
          paylaşım yapılabilir.
        </p>
      </>
    ),
  },
  {
    id: 'cerezler',
    title: 'Çerezler ve kullanım istatistikleri',
    content: (
      <p>
        Sayfaların ve hizmetlerin nasıl kullanıldığını anlamak için Umami ile
        sayfa görüntülemelerini, bağlantı tıklamalarını ve menü, galeri ve
        harita etkileşimlerini ölçüyoruz. Örneğin hangi hizmet kartının
        seçildiğini ve hangi sayfadan arama bağlantısına tıklandığını
        kaydediyoruz. Bu etkileşim kayıtlarına konum koordinatlarınızı, yol
        tarifinizi veya mesaj içeriğinizi eklemiyoruz. Tarayıcı ayarlarınızdan
        çerezleri devre dışı bırakabilirsiniz.
      </p>
    ),
  },
  {
    id: 'guvenlik',
    title: 'Veri güvenliği',
    content: (
      <p>
        Kişisel verilerinizin güvenliğini sağlamak için uygun teknik ve idari
        tedbirler alınmaktadır. Web sitemiz SSL sertifikası ile korunmakta olup,
        tüm veri iletimi şifreli olarak gerçekleşmektedir.
      </p>
    ),
  },
  {
    id: 'haklariniz',
    title: 'Haklarınız',
    content: (
      <>
        <p>KVKK kapsamında aşağıdaki haklara sahipsiniz.</p>
        <ul>
          <li>Kişisel verilerinizin işlenip işlenmediğini öğrenme</li>
          <li>İşlenmişse bilgi talep etme</li>
          <li>
            İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme
          </li>
          <li>Eksik veya yanlış işlenmişse düzeltilmesini isteme</li>
          <li>Silinmesini veya yok edilmesini isteme</li>
        </ul>
      </>
    ),
  },
  {
    id: 'gizlilik-iletisim',
    title: 'İletişim',
    content: (
      <p>
        Gizlilik politikamız hakkında sorularınız için{' '}
        <a
          data-umami-event="call_click"
          data-umami-event-location="privacy"
          href={contactInfo.tel}
        >
          {contactInfo.phone}
        </a>{' '}
        numaralı telefondan veya{' '}
        <DirectionsLink
          data-umami-event="address_click"
          data-umami-event-location="privacy"
        >
          {contactInfo.address}
        </DirectionsLink>{' '}
        adresinden bize ulaşabilirsiniz.
      </p>
    ),
  },
]

export default function GizlilikPolitikasiPage() {
  return (
    <article className={`site-width ${styles.policy}`}>
      <BreadcrumbJsonLd
        path="/gizlilik-politikasi"
        items={[{ name: 'Gizlilik Politikası', href: '/gizlilik-politikasi' }]}
      />
      <Reveal as="header" className={styles.intro}>
        <h1>Gizlilik politikası</h1>
        <p>
          Son güncelleme <time dateTime="2026-12">Aralık 2026</time>
        </p>
      </Reveal>
      <div className={styles.body}>
        <nav
          aria-label="Gizlilik politikası bölümleri"
          className={styles.index}
        >
          {sections.map(({ id, title }) => (
            <a
              data-umami-event="navigation_click"
              data-umami-event-location="privacy_index"
              data-umami-event-destination={id}
              href={`#${id}`}
              key={id}
            >
              {title}
            </a>
          ))}
        </nav>
        <div className={styles.text}>
          {sections.map(({ id, title, content }) => (
            <section id={id} key={id}>
              <h2>{title}</h2>
              {content}
            </section>
          ))}
        </div>
      </div>
    </article>
  )
}
