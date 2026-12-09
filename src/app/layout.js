import { Bebas_Neue, Inter } from 'next/font/google'
import Script from 'next/script'
import AnalyticsEvents from '@/components/AnalyticsEvents'
import './globals.css'

// Body + UI text → Inter (the --font-barlow-cond label var is aliased to
// this in globals.css). Display headings → Bebas Neue.
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-barlow-body',
  display: 'swap',
})

const bebas = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bebas-neue',
  display: 'swap',
})

const siteUrl = 'https://www.zerodefectsatl.com'
const GA_ID = 'G-F3E4S34K3T'

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'AutoBodyShop'],
    name: 'Zero Defects ATL',
    description:
      'CCI Certified Pro, XPEL Authorized and Gtechniq accredited installer in Braselton, GA. Ceramic coatings, XPEL paint protection film (PPF), and paint correction for exotic, luxury and performance vehicles across Northeast Atlanta.',
    url: siteUrl,
    telephone: '+14044063355',
    image: `${siteUrl}/images/gallery/IMG_9517.jpeg`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '5450 Technology Pkwy, Suite 500',
      addressLocality: 'Braselton',
      addressRegion: 'GA',
      postalCode: '30517',
      addressCountry: 'US',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 34.1018,
      longitude: -83.796,
    },
    openingHours: ['Mo-Fr 09:00-18:00', 'Sa 10:00-16:00'],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      bestRating: '5',
      ratingCount: '45',
    },
    review: [
      {
        '@type': 'Review',
        author: { '@type': 'Person', name: 'Keith Campbell' },
        reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5' },
        reviewBody:
          'The black paint came out looking like black chrome! Absolutely beautiful, and bugs can now be wiped off easily. This process and this installer are well worth the money.',
      },
      {
        '@type': 'Review',
        author: { '@type': 'Person', name: 'Kenny Fletcher' },
        reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5' },
        reviewBody:
          'Blown away with the caliber and quality of work — from the GTechniq Crystal Serum Ceramic Coating to the XPEL PPF. His attention to every detail is incredible, just like his company name: ZERO DEFECTS.',
      },
      {
        '@type': 'Review',
        author: { '@type': 'Person', name: 'Anthony Matthew' },
        reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5' },
        reviewBody:
          'Chris did an outstanding and amazing job. My car was looking amazing and brand new. He walked me around and explained everything. Customer service at its best. 10/10 stars.',
      },
    ],
    areaServed: [
      'Braselton, GA',
      'Buford, GA',
      'Cumming, GA',
      'Gainesville, GA',
      'Hoschton, GA',
      'Flowery Branch, GA',
      'Jefferson, GA',
      'Sugar Hill, GA',
      'Suwanee, GA',
      'Atlanta, GA',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Paint Protection & Ceramic Coating Services',
      itemListElement: [
        {
          '@type': 'OfferCatalog',
          name: 'Ceramic Coating',
          itemListElement: [
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'CCI Revolution Ceramic Coating',
                url: `${siteUrl}/ceramic-coating`,
                description: 'Micro Sediment Suspension ceramic coating — 6+ years of protection for paint, trim, plastics and wheels.',
              },
              priceSpecification: {
                '@type': 'PriceSpecification',
                minPrice: 2000,
                maxPrice: 2500,
                priceCurrency: 'USD',
                description: 'Small cars $2,000 · Medium $2,250 · Large $2,500',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'CCI Advance Ceramic Coating',
                url: `${siteUrl}/ceramic-coating`,
                description: 'Best-value ceramic coating — 3–5 years of protection with high gloss and a slick finish.',
              },
              priceSpecification: {
                '@type': 'PriceSpecification',
                minPrice: 1500,
                maxPrice: 2000,
                priceCurrency: 'USD',
                description: 'Small cars $1,500 · Medium $1,750 · Large $2,000',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'CCI Pro Ceramic Coating',
                url: `${siteUrl}/ceramic-coating`,
                description: 'Most affordable coating package — wash, clay bar decontamination, one-step polish and CCI Pro ceramic coating with up to 3 years of protection.',
              },
              priceSpecification: {
                '@type': 'PriceSpecification',
                minPrice: 1000,
                priceCurrency: 'USD',
                description: 'Starting at $1,000',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Gtechniq Crystal Serum Ultra Ceramic Coating',
                url: `${siteUrl}/ceramic-coating`,
                description:
                  'Dual-layer 10H/7H ceramic coating for paint, glass, wheels, calipers and trim. Includes wash, decontamination, clay bar and paint correction. 9-year warranty.',
              },
              priceSpecification: {
                '@type': 'PriceSpecification',
                minPrice: 2500,
                maxPrice: 3000,
                priceCurrency: 'USD',
                description: 'Small cars $2,500 · Medium $2,750 · Large $3,000',
              },
            },
          ],
        },
        {
          '@type': 'OfferCatalog',
          name: 'Paint Protection Film (XPEL)',
          itemListElement: [
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'XPEL PPF — Full Front End',
                url: `${siteUrl}/paint-protection-film`,
                description:
                  'Full hood, front fenders, bumper, mirrors, headlights. Our most popular package — shields all major impact areas from rock chips and road rash. XPEL Ultimate Plus or Stealth, 10-year warranty. Starting at $2,000.',
              },
              priceSpecification: {
                '@type': 'PriceSpecification',
                minPrice: 2000,
                priceCurrency: 'USD',
                description: 'Starting at $2,000; final price depends on the vehicle',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'XPEL PPF — Track Pack',
                url: `${siteUrl}/paint-protection-film`,
                description:
                  'Full hood, front fenders, bumper, mirrors, headlights, A-pillars & 1/4 roof, rocker panels. Track-focused protection for the most capable vehicles. 10-year warranty. Starting at $2,750.',
              },
              priceSpecification: {
                '@type': 'PriceSpecification',
                minPrice: 2750,
                priceCurrency: 'USD',
                description: 'Starting at $2,750; final price depends on the vehicle',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'XPEL PPF — Full Vehicle',
                url: `${siteUrl}/paint-protection-film`,
                description:
                  'Every painted panel covered in XPEL Ultimate Plus (gloss) or Stealth (matte) self-healing film. 10-year warranty. Starting at $6,500 in gloss or $7,000 in Stealth.',
              },
              priceSpecification: {
                '@type': 'PriceSpecification',
                minPrice: 6500,
                priceCurrency: 'USD',
                description: 'Gloss from $6,500 · Stealth from $7,000; final price depends on the vehicle',
              },
            },
          ],
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Paint Correction',
            url: `${siteUrl}/paint-correction`,
            description: 'Multi-stage machine polishing that removes swirls, scratches, water spots and oxidation. Included with every Crystal Serum Ultra coating.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Boat Ceramic Coating & PPF',
            url: `${siteUrl}/marine`,
            description: 'CCI Trident marine ceramic coating, gelcoat correction and clear PPF for wake boats and trailerable boats from Lake Lanier. Done inside the Braselton shop. Quoted per boat.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Aircraft Ceramic Coating',
            url: `${siteUrl}/aviation`,
            description: 'Mobile aircraft paint correction and ceramic coating performed in the owner\'s hangar at North Georgia airports within driving distance of Braselton. Quoted per aircraft.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'RV Ceramic Coating',
            url: `${siteUrl}/rv`,
            description: 'CCI Trident ceramic coating, fiberglass oxidation correction and front-cap PPF for motorhomes, travel trailers, fifth wheels and camper vans. Quoted by length and condition.',
          },
        },
      ],
    },
    hasCredential: [
      { '@type': 'EducationalOccupationalCredential', name: 'CCI Certified Pro Installer' },
      { '@type': 'EducationalOccupationalCredential', name: 'XPEL Authorized Installer' },
      { '@type': 'EducationalOccupationalCredential', name: 'Gtechniq Crystal Serum Ultra Accredited Installer' },
    ],
    knowsAbout: [
      'Ceramic coating',
      'Paint protection film',
      'XPEL Ultimate Plus',
      'XPEL Stealth matte PPF',
      'CCI ceramic coatings',
      'Gtechniq Crystal Serum Ultra',
      'Paint correction',
      'Boat ceramic coating',
      'Aircraft ceramic coating',
      'RV ceramic coating',
      'Exotic and performance car paint care',
    ],
    email: 'zerodefectsatl@gmail.com',
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+14044063355',
      email: 'zerodefectsatl@gmail.com',
      contactType: 'sales',
      areaServed: 'US-GA',
      availableLanguage: 'English',
    },
    priceRange: '$$$',
    sameAs: [
      'https://www.instagram.com/zerodefectsatl',
      'https://maps.app.goo.gl/2vKxF6ayqwKjdA4i7',
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How long does ceramic coating last?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Ceramic coating longevity depends on the product. CCI Revolution provides 6+ years of protection, CCI Advance 3–5 years, and CCI Pro up to 3 years. Gtechniq Crystal Serum Ultra is also available with a 9-year warranty.',
        },
      },
      {
        '@type': 'Question',
        name: 'What is the difference between ceramic coating and paint protection film (PPF)?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Ceramic coating bonds chemically to your paint and provides hydrophobic protection, UV resistance, and enhanced gloss. Paint protection film (PPF) is a physical TPU film that stops rock chips, scratches, and road debris from reaching the paint. For maximum protection, many customers combine both.',
        },
      },
      {
        '@type': 'Question',
        name: 'Do I need paint correction before ceramic coating?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes — ceramic coating locks in whatever is on your paint surface. Zero Defects ATL includes paint correction before every coating application to ensure swirls, water spots, and oxidation are removed first.',
        },
      },
      {
        '@type': 'Question',
        name: 'How much does ceramic coating cost in Braselton, GA?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Zero Defects ATL offers four ceramic coating packages. CCI Pro starts at $1,000 (up to 3 years). CCI Advance is $1,500 small / $1,750 medium / $2,000 large (3–5 years). CCI Revolution is $2,000 small / $2,250 medium / $2,500 large (6+ years). Gtechniq Crystal Serum Ultra is $2,500 small / $2,750 medium / $3,000 large, includes paint correction and a 9-year warranty. Every coating takes a minimum of 2 days in the shop. Call 404-406-3355 for an exact quote.',
        },
      },
      {
        '@type': 'Question',
        name: 'How much does paint protection film (PPF) cost in Braselton, GA?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'XPEL PPF at Zero Defects ATL starts at $2,000 for a Full Front End, $2,750 for the Track Pack, and $6,500 for a full vehicle in gloss ($7,000 in XPEL Stealth satin). Final price depends on the vehicle. Call or text 404-406-3355 for an exact quote.',
        },
      },
      {
        '@type': 'Question',
        name: 'Is Zero Defects ATL an authorized XPEL installer?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. Zero Defects ATL is an XPEL authorized installer, factory-trained at XPEL HQ in San Antonio, TX. Every PPF installation uses computer-cut templates and comes with a 10-year manufacturer warranty.',
        },
      },
    ],
  },
]

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: 'PPF & Ceramic Coating in Atlanta, GA | Zero Defects ATL',
  description:
    'PPF & ceramic coating for metro Atlanta, GA. CCI Certified Pro & XPEL Authorized installer in Braselton. Coatings from $1,000 — get a free quote.',
  keywords: [
    'ceramic coating Braselton GA',
    'PPF installer near Gainesville',
    'ceramic coating near Buford',
    'ceramic coating near Cumming',
    'paint protection film Atlanta',
    'XPEL installer Braselton',
    'CCI ceramic coating installer',
    'Gtechniq installer Georgia',
    'paint correction Atlanta',
    'auto detailing Braselton GA',
    'Zero Defects ATL',
  ],
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'PPF & Ceramic Coating in Atlanta, GA | Zero Defects ATL',
    description:
      'PPF & ceramic coating for metro Atlanta, GA. CCI Certified Pro & XPEL Authorized installer in Braselton. Coatings from $1,000 — get a free quote.',
    url: siteUrl,
    siteName: 'Zero Defects ATL',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/images/gallery/IMG_9517.jpeg',
        width: 1200,
        height: 800,
        alt: 'Zero Defects ATL — ceramic coating and PPF in Braselton GA',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PPF & Ceramic Coating in Atlanta, GA | Zero Defects ATL',
    description:
      'PPF & ceramic coating for metro Atlanta, GA. CCI Certified Pro & XPEL Authorized installer in Braselton. Coatings from $1,000 — get a free quote.',
    images: ['/images/gallery/IMG_9517.jpeg'],
  },
}

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${bebas.variable} ${inter.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body>
        {children}
        <AnalyticsEvents />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_ID}');
          `}
        </Script>
      </body>
    </html>
  )
}
