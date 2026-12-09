import ServiceLanding from '@/components/ServiceLanding'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  path: '/rv',
  title: 'RV Ceramic Coating & Paint Protection in North Georgia | Zero Defects ATL',
  description:
    'Ceramic coating, fiberglass and gelcoat correction, and paint protection film for motorhomes, travel trailers, fifth wheels and camper vans in North Georgia. CCI Certified Pro Installer in Braselton, GA.',
  keywords: [
    'RV ceramic coating Georgia',
    'motorhome ceramic coating',
    'travel trailer ceramic coating',
    'RV detailing Gainesville GA',
    'RV paint protection film',
    'camper van ceramic coating',
    'fifth wheel detailing Georgia',
  ],
  image: '/images/gallery/IMG_9517.jpeg',
})

export default function RvPage() {
  return (
    <ServiceLanding
      path="/rv"
      eyebrow="RV · Motorhomes, Trailers & Vans"
      h1="RV Ceramic Coating & Protection"
      serviceType="RV Ceramic Coating"
      schemaName="RV Ceramic Coating, Fiberglass Correction & PPF"
      schemaDescription="Ceramic coating, fiberglass and gelcoat correction, and paint protection film for motorhomes, travel trailers, fifth wheels and camper vans, from a CCI Certified Pro Installer based in Braselton, GA."
      heroImage="/images/gallery/IMG_9517.jpeg"
      heroAlt="Inside the Zero Defects ATL shop in Braselton, GA"
      lead="Georgia sun is brutal on an RV. Fiberglass chalks and yellows, black streaks run down from every seam, and a front cap full of bugs takes an afternoon to scrub. We correct the oxidation and protect the whole rig with a professional ceramic coating, so it rinses clean and stays bright between trips."
      highlights={[
        { title: 'Stop the chalking', body: 'Oxidized, chalky fiberglass and gelcoat is polished back to gloss, then sealed with a UV-resistant ceramic coating.' },
        { title: 'Easier washing', body: 'A coated surface sheds black streaks, road grime and bug splatter instead of letting them bake on.' },
        { title: 'Front-cap PPF', body: 'Clear paint protection film on the front cap and lower panels takes rock chips and road debris on long highway runs.' },
      ]}
      included={[
        'Wash and decontamination of the full exterior',
        'Fiberglass, gelcoat and paint oxidation correction',
        'Professional ceramic coating on painted and gelcoat surfaces',
        'Optional PPF on the front cap and high-impact areas',
        'Motorhomes, travel trailers, fifth wheels and camper vans',
        'Care guide for washing a coated RV',
      ]}
      areaHeading="RV owners in North Georgia"
      areaText="We are based in Braselton, close to I-85 and I-985, and work with RV owners from Gainesville, Buford, Cumming, Jefferson, Lake Lanier and the North Georgia mountains. Call to talk through your rig — its size decides how and where we do the work."
      faq={[
        { q: 'How much does it cost to ceramic coat an RV?', a: 'RVs are priced by length, type and how oxidized the finish is. Call or text 404-406-3355 with the year, make, length and a few photos for a quote.' },
        { q: 'Is ceramic coating worth it on an RV?', a: 'An RV has a lot of surface sitting in the sun. A coating adds UV protection against fading and chalking and makes the big wash days much shorter.' },
        { q: 'What types of RVs do you work on?', a: 'Motorhomes, travel trailers, fifth wheels, toy haulers and camper vans. Call us with your rig’s size and we will plan the job.' },
        { q: 'Can you fix oxidized, chalky fiberglass?', a: 'Usually, yes. Machine polishing removes the oxidized layer and restores gloss before we seal it with a coating.' },
      ]}
      related={[
        { href: '/marine', eyebrow: 'Specialty', label: 'Boat Coating' },
        { href: '/aviation', eyebrow: 'Specialty', label: 'Aircraft Coating' },
        { href: '/paint-protection-film', eyebrow: 'Automotive', label: 'PPF' },
      ]}
    />
  )
}
