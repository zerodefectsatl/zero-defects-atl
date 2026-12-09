import TilePage from '@/components/TilePage'
import Footer from '@/components/Footer'
import { GUIDES } from '@/lib/guides'
import { pageMetadata, SITE_URL } from '@/lib/seo'

export const metadata = pageMetadata({
  path: '/guides',
  title: 'Ceramic Coating & PPF Guides | Zero Defects ATL',
  description:
    'Straight answers from a Braselton, GA installer: 2026 ceramic coating prices, CCI vs System X vs Gtechniq, PPF vs ceramic coating, and boat ceramic coating for Lake Lanier.',
  keywords: ['ceramic coating guide', 'PPF guide', 'ceramic coating cost Georgia', 'boat ceramic coating Lake Lanier'],
})

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Zero Defects ATL guides',
  itemListElement: GUIDES.map((g, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    url: `${SITE_URL}/guides/${g.slug}`,
    name: g.title,
  })),
}

export default function GuidesIndex() {
  return (
    <TilePage jsonLd={jsonLd}>
      <article className="zd-guide">
        <nav className="zd-guide__crumbs" aria-label="Breadcrumb">
          <a href="/">Home</a> / Guides
        </nav>
        <div className="zd-guide__eyebrow">Guides</div>
        <h1>Straight answers before you book</h1>
        <p className="zd-guide__lead">
          What things cost, how the brands compare, and which protection your car or boat actually needs, written by
          the installers at Zero Defects ATL in Braselton, GA.
        </p>
        <div className="zd-guide__cards">
          {GUIDES.map((g) => (
            <a key={g.slug} href={`/guides/${g.slug}`} className="zd-guide__card">
              <span className="zd-guide__eyebrow">{g.eyebrow}</span>
              <strong>{g.title}</strong>
              <span>{g.summary}</span>
            </a>
          ))}
        </div>
      </article>
      <Footer />
    </TilePage>
  )
}
