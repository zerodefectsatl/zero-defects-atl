import TilePage from '@/components/TilePage'
import Footer from '@/components/Footer'
import { SITE_URL, BUSINESS, DEFAULT_OG_IMAGE } from '@/lib/seo'
import { GUIDES_UPDATED } from '@/lib/guides'

// Renders **bold** and [text](/href) inside guide copy.
export function Rich({ text }) {
  const parts = []
  const re = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)/g
  let last = 0
  let m
  let i = 0
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index))
    if (m[1]) parts.push(<strong key={i++}>{m[1]}</strong>)
    else parts.push(<a key={i++} href={m[3]}>{m[2]}</a>)
    last = re.lastIndex
  }
  if (last < text.length) parts.push(text.slice(last))
  return parts
}

function guideJsonLd(g) {
  const url = `${SITE_URL}/guides/${g.slug}`
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: g.title,
      description: g.description,
      image: `${SITE_URL}${g.image || DEFAULT_OG_IMAGE}`,
      datePublished: GUIDES_UPDATED,
      dateModified: GUIDES_UPDATED,
      mainEntityOfPage: url,
      author: { '@type': 'Organization', name: BUSINESS.name, url: SITE_URL },
      publisher: { '@type': 'Organization', name: BUSINESS.name, url: SITE_URL },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE_URL}/guides` },
        { '@type': 'ListItem', position: 3, name: g.title, item: url },
      ],
    },
  ]
}

export default function GuideArticle({ guide: g }) {
  const updated = new Date(`${GUIDES_UPDATED}T12:00:00Z`).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
  return (
    <TilePage jsonLd={guideJsonLd(g)}>
      <article className="zd-guide">
        <nav className="zd-guide__crumbs" aria-label="Breadcrumb">
          <a href="/">Home</a> / <a href="/guides">Guides</a>
        </nav>
        <div className="zd-guide__eyebrow">{g.eyebrow}</div>
        <h1>{g.title}</h1>
        <p className="zd-guide__meta">
          By Zero Defects ATL · CCI Certified Pro Installer &amp; XPEL Authorized Installer · Braselton, GA since 2008 · Updated {updated}
        </p>
        <p className="zd-guide__lead">{g.lead}</p>

        {g.sections.map((s) => (
          <section key={s.h}>
            <h2>{s.h}</h2>
            {s.p?.map((t, i) => (
              <p key={i}><Rich text={t} /></p>
            ))}
            {s.table && (
              <div className="zd-guide__table">
                <table>
                  <thead>
                    <tr>{s.table.head.map((h, i) => <th key={i} scope="col">{h}</th>)}</tr>
                  </thead>
                  <tbody>
                    {s.table.rows.map((r, i) => (
                      <tr key={i}>
                        {r.map((c, j) => (j === 0 ? <th key={j} scope="row">{c}</th> : <td key={j}>{c}</td>))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {s.list && (
              <ul>
                {s.list.map((t, i) => (
                  <li key={i}><Rich text={t} /></li>
                ))}
              </ul>
            )}
            {s.after?.map((t, i) => (
              <p key={i}><Rich text={t} /></p>
            ))}
          </section>
        ))}

        {g.faq?.length > 0 && (
          <section>
            <h2>Quick answers</h2>
            {g.faq.map((f) => (
              <div key={f.q} className="zd-guide__qa">
                <h3>{f.q}</h3>
                <p><Rich text={f.a} /></p>
              </div>
            ))}
          </section>
        )}

        <aside className="zd-guide__cta">
          <div>
            <strong>Get an exact quote</strong>
            <span>Call or text 404-406-3355 · 5450 Technology Pkwy, Suite 500, Braselton, GA 30517</span>
          </div>
          <a href="tel:+14044063355">Call / Text</a>
        </aside>

        {g.related?.length > 0 && (
          <nav className="zd-guide__related" aria-label="Related">
            <span>Related</span>
            {g.related.map((r) => (
              <a key={r.href} href={r.href}>{r.label} →</a>
            ))}
          </nav>
        )}
      </article>
      <Footer />
    </TilePage>
  )
}
