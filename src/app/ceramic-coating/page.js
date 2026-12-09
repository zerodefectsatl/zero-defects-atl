import ServiceLanding from '@/components/ServiceLanding'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  path: '/ceramic-coating',
  title: 'Ceramic Coating in Braselton, GA | CCI Certified Pro Installer | Zero Defects ATL',
  description:
    'CCI ceramic coatings in Braselton, GA from $1,000 — CCI Pro, Advance and Revolution, installed by a CCI Certified Pro Installer. Serving Buford, Cumming, Gainesville & metro Atlanta.',
  keywords: [
    'ceramic coating Braselton GA',
    'ceramic coating near Buford',
    'ceramic coating near Cumming',
    'ceramic coating Gainesville GA',
    'CCI ceramic coating installer',
    'CCI Revolution ceramic coating',
    'Gtechniq Crystal Serum Ultra installer',
    'ceramic coating Atlanta',
    'ceramic coating near me',
    'car ceramic coating Georgia',
  ],
  image: '/images/gallery/IMG_9517.jpeg',
})

export default function CeramicCoatingPage() {
  return (
    <ServiceLanding
      path="/ceramic-coating"
      eyebrow="CCI Certified Pro Installer"
      h1="Ceramic Coating in Braselton, GA"
      serviceType="Ceramic Coating"
      schemaDescription="CCI ceramic coatings (CCI Pro, Advance and Revolution) installed by a CCI Certified Pro Installer in Braselton, GA, serving Buford, Cumming, Gainesville and metro Atlanta. From $1,000, with up to 6+ years of protection."
      heroImage="/images/gallery/IMG_9517.jpeg"
      lead="A ceramic coating chemically bonds to your factory paint to add deep gloss, hydrophobic water beading, and UV protection. As a CCI Certified Pro Installer, we offer three CCI packages — Pro, Advance and Revolution — from $1,000, every one prepped and installed inside our Braselton shop so you lock in flawless paint, not flaws."
      highlights={[
        { title: 'CCI Revolution', body: 'Micro Sediment Suspension packs more ceramic into every bond — 6+ years of protection on paint, trim, plastics and wheels.' },
        { title: 'A package for every car', body: 'CCI Pro from $1,000, CCI Advance from $1,500, CCI Revolution from $2,000. Paint is prepped before every coating — we never seal in swirls.' },
        { title: 'Built for Georgia', body: 'Hydrophobic, UV-stable protection that handles GA heat, pollen, and summer storms.' },
      ]}
      included={[
        'CCI Revolution · 6+ years of protection',
        'CCI Advance · 3–5 years, daily-driver value',
        'CCI Pro · up to 3 years, our most affordable package',
        'Gtechniq Crystal Serum Ultra · 9-year warranty',
        'Full multi-stage paint correction on every install',
        'Aftercare guide + maintenance walkthrough',
      ]}
      faq={[
        { q: 'How long does ceramic coating last?', a: 'CCI Revolution lasts 6+ years, CCI Advance lasts 3–5 years, and CCI Pro lasts up to 3 years. We also offer Gtechniq Crystal Serum Ultra with a 9-year warranty. Real-world longevity depends on wash habits and whether the car is garaged.' },
        { q: 'How much does ceramic coating cost near Braselton?', a: 'CCI Pro starts at $1,000. CCI Advance is $1,500 small / $1,750 medium / $2,000 large. CCI Revolution is $2,000 small / $2,250 medium / $2,500 large. Gtechniq Crystal Serum Ultra is $2,500 small / $2,750 medium / $3,000 large, including paint correction. Every coating takes a minimum of 2 days in our shop. Call 404-406-3355 for an exact quote.' },
        { q: 'How long does a ceramic coating take?', a: 'Every ceramic coating package takes a minimum of 2 days and is done entirely inside our Braselton shop — never in a driveway.' },
        { q: 'Do you serve Buford, Cumming, and Gainesville?', a: 'Yes — we\'re based in Braselton and regularly coat cars from Buford, Cumming, Gainesville, Flowery Branch, and across metro Atlanta.' },
      ]}
      related={[
        { href: '/paint-protection-film', eyebrow: 'Add Protection', label: 'Paint Protection Film' },
        { href: '/paint-correction', eyebrow: 'The First Step', label: 'Paint Correction' },
        { href: '/guides/ceramic-coating-cost-north-georgia', eyebrow: 'Guide', label: 'Ceramic Coating Cost (2026)' },
      ]}
    />
  )
}
