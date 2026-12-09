import { notFound } from 'next/navigation'
import ServiceLanding from '@/components/ServiceLanding'
import { CITIES, getCity } from '@/lib/cities'
import { pageMetadata } from '@/lib/seo'

// City × service landing pages: /paint-protection-film/<city>. Only the
// cities in CITIES are built; anything else 404s.
export const dynamicParams = false

export function generateStaticParams() {
  return CITIES.map((c) => ({ city: c.slug }))
}

// A different finished car on each city page.
const HEROES = {
  buford: { src: '/images/gallery/IMG_8513.jpeg', alt: 'Tesla Model Y with XPEL Ultimate Plus paint protection film' },
  cumming: { src: '/images/gallery/IMG_8433.jpeg', alt: 'Aston Martin DB11 in full XPEL Stealth matte PPF' },
  gainesville: { src: '/images/gallery/IMG_8718.jpeg', alt: 'Cadillac CT5-V Blackwing in full XPEL PPF' },
  'flowery-branch': { src: '/images/gallery/IMG_7885.jpeg', alt: 'BMW M3 in full XPEL Ultimate Plus PPF' },
  hoschton: { src: '/images/gallery/IMG_9306.jpeg', alt: 'Corvette Z06 in full XPEL Ultimate Plus PPF' },
  jefferson: { src: '/images/gallery/IMG_8882.jpeg', alt: 'Porsche 911 GTS in XPEL Stealth matte PPF' },
  suwanee: { src: '/images/gallery/IMG_9219.jpeg', alt: 'Ferrari 296 GTS in full PPF' },
  'sugar-hill': { src: '/images/gallery/IMG_8707.jpeg', alt: 'Ferrari 488 Spider with XPEL Ultimate PPF' },
}

export async function generateMetadata({ params }) {
  const { city: slug } = await params
  const city = getCity(slug)
  if (!city) return {}
  return pageMetadata({
    path: `/paint-protection-film/${city.slug}`,
    title: `PPF ${city.name}, GA | XPEL Paint Protection Film | Zero Defects ATL`,
    description: `XPEL paint protection film for ${city.name}, GA — Full Front End from $2,000, Track Pack from $2,750, Full Car from $6,500. Installed in our Braselton shop, ${city.drive}.`,
    keywords: [
      `PPF ${city.name} GA`,
      `paint protection film ${city.name}`,
      `clear bra ${city.name} GA`,
      `XPEL installer near ${city.name}`,
      `${city.name} PPF cost`,
    ],
    image: HEROES[city.slug]?.src,
  })
}

export default async function CityPpfPage({ params }) {
  const { city: slug } = await params
  const city = getCity(slug)
  if (!city) notFound()
  const hero = HEROES[city.slug] || { src: '/images/gallery/ppf-r8-01.jpg', alt: 'XPEL paint protection film at Zero Defects ATL' }

  return (
    <ServiceLanding
      path={`/paint-protection-film/${city.slug}`}
      backHref="/paint-protection-film"
      backLabel="Paint protection film"
      eyebrow={`XPEL Authorized · Serving ${city.name}`}
      h1={`Paint Protection Film in ${city.name}, GA`}
      serviceType="Paint Protection Film"
      schemaName={`Paint Protection Film in ${city.name}, GA`}
      schemaAreas={[city.name]}
      schemaParent={{ name: 'Paint Protection Film', path: '/paint-protection-film' }}
      schemaDescription={`XPEL paint protection film (clear bra) for ${city.name}, GA drivers, installed by an XPEL Authorized installer in Braselton, ${city.drive}. Full Front End from $2,000, Track Pack from $2,750, Full Car from $6,500.`}
      heroImage={hero.src}
      heroAlt={hero.alt}
      lead={city.ppf}
      highlights={[
        { title: 'Full Front End · from $2,000', body: 'Full hood, front fenders, bumper, mirrors and headlights. One full day in our shop.' },
        { title: 'Track Pack · from $2,750', body: 'Everything in the Full Front End plus A-pillars, the front of the roof and rocker panels.' },
        { title: 'Full Car · from $6,500', body: 'Every painted panel. $6,500 in gloss, $7,000 in XPEL Stealth satin. 2+ days in our shop.' },
      ]}
      included={[
        'XPEL Ultimate Plus self-healing film (or Stealth satin)',
        '10-year manufacturer warranty',
        'Computer-cut templates for precise fitment',
        'Installed entirely inside our Braselton shop',
        `${city.name} drop-off: ${city.drive}`,
        'Optional CCI ceramic coating over the film',
      ]}
      areaHeading={`PPF for ${city.name} and ${city.county}`}
      areaText={`${city.local} Our shop is at 5450 Technology Pkwy, Suite 500, Braselton, GA 30517 — ${city.drive}. We have been doing this professionally since 2008.`}
      faq={[
        { q: `How much does PPF cost in ${city.name}?`, a: 'XPEL PPF starts at $2,000 for a Full Front End, $2,750 for the Track Pack, and $6,500 for a full vehicle in gloss ($7,000 in XPEL Stealth satin). Final price depends on the vehicle — call or text 404-406-3355 for an exact quote.' },
        { q: 'How long does PPF installation take?', a: 'A Full Front End takes one full day in our shop. A full-car wrap takes at least 2 days.' },
        { q: `Do you install PPF in ${city.name}?`, a: `We install in our Braselton shop so the film goes on in a clean, controlled space. From ${city.name} we are ${city.drive}.` },
        { q: 'Can I add ceramic coating on top of PPF?', a: 'Yes. A CCI ceramic coating over the film makes it easier to wash and adds gloss — many clients do both.' },
      ]}
      related={[
        { href: `/ceramic-coating/${city.slug}`, eyebrow: city.name, label: 'Ceramic Coating' },
        { href: `/service-areas/${city.slug}`, eyebrow: 'Service Area', label: `${city.name}, GA` },
        { href: '/paint-protection-film', eyebrow: 'All about', label: 'PPF' },
      ]}
    />
  )
}
