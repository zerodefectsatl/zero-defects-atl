import { notFound } from 'next/navigation'
import ServiceLanding from '@/components/ServiceLanding'
import { CITIES, getCity } from '@/lib/cities'
import { pageMetadata } from '@/lib/seo'

// City × service landing pages: /ceramic-coating/<city>. Only the cities in
// CITIES are built; anything else 404s.
export const dynamicParams = false

export function generateStaticParams() {
  return CITIES.map((c) => ({ city: c.slug }))
}

// A different finished car on each city page.
const HEROES = {
  buford: { src: '/images/gallery/IMG_7531.jpeg', alt: 'GMC Sierra 2500HD Denali with a fresh ceramic coating' },
  cumming: { src: '/images/gallery/IMG_9439.jpeg', alt: 'Porsche 911 GT2 RS ceramic coated and wrapped in XPEL film' },
  gainesville: { src: '/images/gallery/IMG_7573.jpeg', alt: 'Ford F-250 Super Duty after paint correction and ceramic coating' },
  'flowery-branch': { src: '/images/gallery/IMG_8146.jpeg', alt: 'Jeep Wrangler Rubicon with a ceramic coating' },
  hoschton: { src: '/images/gallery/IMG_7388.jpeg', alt: 'Porsche Cayenne GTS after paint correction and ceramic coating' },
  jefferson: { src: '/images/gallery/IMG_7530.jpeg', alt: 'GMC Sierra 2500HD Denali after ceramic coating' },
  suwanee: { src: '/images/gallery/IMG_8143.jpeg', alt: 'Tesla Model S after paint correction and ceramic coating' },
  'sugar-hill': { src: '/images/gallery/IMG_8054.jpeg', alt: 'Corvette Z06 after paint correction and ceramic coating' },
}

export async function generateMetadata({ params }) {
  const { city: slug } = await params
  const city = getCity(slug)
  if (!city) return {}
  return pageMetadata({
    path: `/ceramic-coating/${city.slug}`,
    title: `Ceramic Coating ${city.name}, GA | CCI Certified Pro | Zero Defects ATL`,
    description: `CCI ceramic coating for ${city.name}, GA from $1,000 — CCI Pro, Advance and Revolution, installed in our Braselton shop (${city.drive}). 2-day minimum, paint corrected first.`,
    keywords: [
      `ceramic coating ${city.name} GA`,
      `ceramic coating near ${city.name}`,
      `${city.name} ceramic coating cost`,
      `CCI ceramic coating ${city.name}`,
      `car detailing ${city.name} GA`,
    ],
    image: HEROES[city.slug]?.src,
  })
}

export default async function CityCeramicCoatingPage({ params }) {
  const { city: slug } = await params
  const city = getCity(slug)
  if (!city) notFound()
  const hero = HEROES[city.slug] || { src: '/images/gallery/IMG_9517.jpeg', alt: 'Ceramic coated car at Zero Defects ATL' }

  return (
    <ServiceLanding
      path={`/ceramic-coating/${city.slug}`}
      backHref="/ceramic-coating"
      backLabel="Ceramic coating"
      eyebrow={`CCI Certified Pro · Serving ${city.name}`}
      h1={`Ceramic Coating in ${city.name}, GA`}
      serviceType="Ceramic Coating"
      schemaName={`Ceramic Coating in ${city.name}, GA`}
      schemaAreas={[city.name]}
      schemaParent={{ name: 'Ceramic Coating', path: '/ceramic-coating' }}
      schemaDescription={`CCI ceramic coatings (CCI Pro, Advance and Revolution) for ${city.name}, GA drivers, installed by a CCI Certified Pro Installer in Braselton, ${city.drive}. From $1,000; minimum 2 days in the shop.`}
      heroImage={hero.src}
      heroAlt={hero.alt}
      lead={city.coating}
      highlights={[
        { title: 'CCI Pro · from $1,000', body: 'Our most affordable package: wash, clay, 1-step polish and CCI Pro coating — up to 3 years of protection.' },
        { title: 'CCI Advance · from $1,500', body: '3–5 years of gloss and water beading. $1,500 small / $1,750 medium / $2,000 large.' },
        { title: 'CCI Revolution · from $2,000', body: '6+ years on paint, trim, plastics and wheels. $2,000 small / $2,250 medium / $2,500 large.' },
      ]}
      included={[
        'Wash, decontamination and polishing before every coating',
        'Done entirely inside our Braselton shop — never a driveway job',
        'Minimum 2 days so the coating cures properly',
        `${city.name} drop-off: ${city.drive}`,
        'Gtechniq Crystal Serum Ultra also available on request',
        'Aftercare guide + maintenance walkthrough at pickup',
      ]}
      areaHeading={`Ceramic coating for ${city.name} and ${city.county}`}
      areaText={`${city.local} Our shop is at 5450 Technology Pkwy, Suite 500, Braselton, GA 30517 — ${city.drive}. We have been doing this professionally since 2008.`}
      faq={[
        { q: `How much is ceramic coating in ${city.name}?`, a: 'CCI Pro starts at $1,000. CCI Advance is $1,500 small / $1,750 medium / $2,000 large. CCI Revolution is $2,000 small / $2,250 medium / $2,500 large. Call or text 404-406-3355 with your vehicle for an exact quote.' },
        { q: 'How long will I be without my car?', a: 'Every coating package takes a minimum of 2 days. All of the work — wash, decontamination, paint correction and coating — happens inside our Braselton shop.' },
        { q: `Do you come to ${city.name}?`, a: `Coatings are done in our shop, not mobile, so the paint is corrected and cured in a controlled space. From ${city.name} we are ${city.drive}.` },
        { q: 'Which CCI coating should I pick?', a: 'CCI Pro (up to 3 years) is the budget-friendly option, CCI Advance (3–5 years) suits most daily drivers, and CCI Revolution (6+ years) is for owners keeping the car long-term or wanting maximum protection.' },
      ]}
      related={[
        { href: `/paint-protection-film/${city.slug}`, eyebrow: city.name, label: 'PPF' },
        { href: `/service-areas/${city.slug}`, eyebrow: 'Service Area', label: `${city.name}, GA` },
        { href: '/ceramic-coating', eyebrow: 'All about', label: 'Ceramic Coating' },
      ]}
    />
  )
}
