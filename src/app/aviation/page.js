import ServiceLanding from '@/components/ServiceLanding'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  path: '/aviation',
  title: 'Aircraft Ceramic Coating & Detailing in North Georgia | Zero Defects ATL',
  description:
    'Mobile aircraft ceramic coating and paint correction, done in your hangar. We travel to airports across North Georgia — Gainesville, Jefferson, Winder, Lawrenceville, Athens and more.',
  keywords: [
    'aircraft ceramic coating Georgia',
    'airplane ceramic coating',
    'aircraft detailing Gainesville GA',
    'aircraft detailing Lee Gilmer airport',
    'aircraft paint correction',
    'hangar detailing North Georgia',
    'Cirrus ceramic coating',
    'Cessna detailing Georgia',
  ],
  image: '/images/gallery/IMG_0197.jpeg',
})

export default function AviationPage() {
  return (
    <ServiceLanding
      path="/aviation"
      eyebrow="Aviation · We Come to Your Hangar"
      h1="Aircraft Ceramic Coating"
      serviceType="Aircraft Ceramic Coating"
      schemaName="Aircraft Ceramic Coating & Paint Correction"
      schemaAreas={['Gainesville', 'Jefferson', 'Winder', 'Lawrenceville', 'Athens', 'Braselton', 'Buford', 'Cumming']}
      schemaDescription="Mobile aircraft ceramic coating and paint correction performed in the owner's hangar at airports within driving distance of Braselton, GA, including Gainesville, Jefferson, Winder, Lawrenceville and Athens."
      heroImage="/images/gallery/IMG_0197.jpeg"
      heroAlt="Cirrus aircraft in a hangar during a Zero Defects ATL ceramic coating"
      lead="Your aircraft doesn’t come to us — we come to it. We correct and ceramic coat piston singles and light aircraft right in your hangar, so bugs, exhaust stains and oxidation come off with less effort and the paint holds its gloss between flights."
      highlights={[
        { title: 'In your hangar', body: 'We bring the equipment and work where your aircraft lives. No ferry flight, no tie-down outside.' },
        { title: 'Easier clean-up', body: 'A ceramic coating lets bug residue on leading edges and exhaust soot on the belly wipe off instead of baking on.' },
        { title: 'Paint correction first', body: 'Oxidation and haze are polished out by hand and machine before the coating is applied, so you seal in gloss, not dullness.' },
      ]}
      included={[
        'Exterior wash and decontamination in your hangar',
        'Paint correction to remove oxidation and haze',
        'Professional ceramic coating on painted surfaces',
        'Attention to leading edges, cowling and belly',
        'Care guide for washing a coated aircraft',
        'Scheduled around your flying',
      ]}
      gallery={[
        { src: '/images/gallery/IMG_0196.jpeg', alt: 'Lime and grey Cirrus aircraft in its hangar' },
        { src: '/images/gallery/IMG_2094.jpeg', alt: 'Maroon and white Cessna in a hangar after detailing' },
        { src: '/images/gallery/IMG_1473.jpeg', alt: 'Red and white Cessna after detailing' },
        { src: '/images/gallery/IMG_0141.jpeg', alt: 'Cirrus aircraft in a hangar during detailing' },
        { src: '/images/gallery/IMG_1505.jpeg', alt: 'Red and white Cessna paint detail' },
        { src: '/images/gallery/IMG_2091.jpeg', alt: 'Cessna in a hangar during a ceramic coating' },
      ]}
      areaHeading="Airports we travel to"
      areaText="We work at airports within driving distance of our Braselton base, including Lee Gilmer Memorial in Gainesville, Jackson County in Jefferson, Barrow County in Winder, Gwinnett County–Briscoe Field in Lawrenceville and Athens–Ben Epps. Flying out of somewhere else in North Georgia? Call and ask."
      faq={[
        { q: 'Do I need to bring the aircraft to you?', a: 'No. Aircraft work is mobile — we come to your hangar at airports within driving distance of Braselton.' },
        { q: 'How much does an aircraft ceramic coating cost?', a: 'It depends on the aircraft type, size and paint condition. Call or text 404-406-3355 with your make, model and home airport for a quote.' },
        { q: 'What aircraft do you work on?', a: 'Piston singles and light aircraft such as Cirrus and Cessna models. Call us about larger aircraft.' },
        { q: 'Which airports do you go to?', a: 'Lee Gilmer Memorial (Gainesville), Jackson County (Jefferson), Barrow County (Winder), Gwinnett County–Briscoe Field (Lawrenceville), Athens–Ben Epps and other North Georgia airports within driving distance.' },
      ]}
      related={[
        { href: '/marine', eyebrow: 'Specialty', label: 'Boat Coating' },
        { href: '/rv', eyebrow: 'Specialty', label: 'RV Coating' },
        { href: '/ceramic-coating', eyebrow: 'Automotive', label: 'Ceramic Coating' },
      ]}
    />
  )
}
