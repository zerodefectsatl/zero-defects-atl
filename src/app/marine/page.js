import ServiceLanding from '@/components/ServiceLanding'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  path: '/marine',
  title: 'Boat Ceramic Coating & PPF near Lake Lanier | Zero Defects ATL',
  description:
    'Marine ceramic coating, gelcoat correction and paint protection film for wake boats and runabouts near Lake Lanier. CCI Trident marine coating, done inside our Braselton shop by a CCI Certified Pro Installer.',
  keywords: [
    'boat ceramic coating Lake Lanier',
    'marine ceramic coating Georgia',
    'wake boat ceramic coating',
    'boat paint protection film',
    'boat detailing Lake Lanier',
    'gelcoat correction Gainesville GA',
    'boat detailing Buford GA',
    'Nautique ceramic coating',
    'CCI Trident marine coating',
    'CCI Trident installer Georgia',
  ],
  image: '/images/marine/nautique-8954.jpg',
})

export default function MarinePage() {
  return (
    <ServiceLanding
      path="/marine"
      eyebrow="Marine · Lake Lanier"
      h1="Boat Ceramic Coating & PPF"
      serviceType="Marine Ceramic Coating"
      schemaName="Boat Ceramic Coating, Gelcoat Correction & PPF"
      schemaDescription="CCI Trident marine ceramic coating, gelcoat and paint correction, and paint protection film for wake boats, runabouts and other trailerable boats from Lake Lanier and North Georgia. All work done inside our Braselton, GA shop by a CCI Certified Pro Installer."
      heroImage="/images/marine/nautique-8954.jpg"
      heroAlt="Super Air Nautique wake boat inside the Zero Defects ATL shop in Braselton"
      lead="Lake Lanier is hard on a boat: UV, hard-water spots, and a summer of sun bake straight into gelcoat and metal-flake paint. We bring your boat inside our Braselton shop — trailer and all — correct the finish, and lock it in with CCI Trident, a ceramic coating purpose-built for marine use, so it rinses clean all season."
      highlights={[
        { title: 'CCI Trident marine coating', body: 'Purpose-built by CCI for gelcoat, fiberglass, plastics, powder coat, paint and metal — deep gloss, strong chemical resistance and serious water repellency.' },
        { title: 'Done in our shop', body: 'Your boat comes inside our clean, enclosed shop — no dock-side or driveway work, no pollen or rain landing on a curing coating.' },
        { title: 'Gelcoat & flake correction', body: 'Oxidation, water spots and swirls are machine-polished out of gelcoat and metal-flake paint before anything is sealed in.' },
        { title: 'PPF for high-wear areas', body: 'Clear film on the bow, keel and trailer-contact areas takes the abuse from bunks, rollers and docking instead of your finish.' },
      ]}
      included={[
        'Hull and topside gelcoat / paint decontamination',
        'Machine correction of oxidation, water spots and swirls',
        'CCI Trident coating on gelcoat, fiberglass, paint, powder coat and metal',
        'Vinyl seat and upholstery protection',
        'Optional clear PPF on bow, keel and roller contact points',
        'Aftercare walkthrough for lake-season maintenance',
      ]}
      gallery={[
        { src: '/images/marine/nautique-6936.jpg', alt: 'Blue Super Air Nautique wake boat inside the Zero Defects ATL shop' },
        { src: '/images/marine/nautique-4381.jpg', alt: 'Red and silver Super Air Nautique on its trailer in the Braselton shop' },
        { src: '/images/marine/nautique-6981.jpg', alt: 'Super Air Nautique hull graphics after correction and coating' },
        { src: '/images/marine/nautique-6956.jpg', alt: 'Mirror reflections in corrected metal-flake boat paint' },
        { src: '/images/marine/nautique-6971.jpg', alt: 'Water beading on a ceramic coated boat hull' },
        { src: '/images/marine/nautique-6937.jpg', alt: 'Wake boat interior and tower inside the shop' },
      ]}
      areaHeading="Serving Lake Lanier boat owners"
      areaText="Our shop is in Braselton, a short tow from the Lake Lanier ramps in Gainesville, Flowery Branch, Buford, Sugar Hill and Cumming. Trailer the boat to 5450 Technology Pkwy, Suite 500, Braselton, GA 30517 and we take it from there. Off-season and early spring are the best times to book."
      faq={[
        { q: 'Where is the boat work done?', a: 'Every boat is done inside our Braselton shop, not at the dock or in a driveway. Bring it in on the trailer and it stays indoors until the coating has cured.' },
        { q: 'How much does a boat ceramic coating cost?', a: 'It depends on the boat’s length, its condition and how much correction the gelcoat needs. Call or text 404-406-3355 with the make, model and a few photos for a quote.' },
        { q: 'What coating do you use on boats?', a: 'CCI Trident — CCI\u2019s marine, RV and powersports coating. It is made for gelcoat, fiberglass-reinforced plastic, plastics, powder coat, paint and metals, and is installed by a CCI Certified Pro Installer.' },
        { q: 'Why ceramic coat a boat?', a: 'A coating makes gelcoat and paint slick and hydrophobic, so lake water, scum lines and bugs rinse off instead of staining, and it adds UV protection against fading and oxidation.' },
        { q: 'What kinds of boats do you work on?', a: 'Trailerable boats that fit in our shop — wake and ski boats, bowriders, runabouts and similar. Call us about anything larger.' },
        { q: 'When should I book?', a: 'Off-season and early spring, so the boat is protected before lake season starts. Summer slots fill quickly.' },
      ]}
      related={[
        { href: '/aviation', eyebrow: 'Specialty', label: 'Aircraft Coating' },
        { href: '/rv', eyebrow: 'Specialty', label: 'RV Coating' },
        { href: '/guides/boat-ceramic-coating-lake-lanier', eyebrow: 'Guide', label: 'Boat Coating for Lake Lanier' },
      ]}
    />
  )
}
