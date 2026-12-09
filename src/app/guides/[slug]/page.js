import GuideArticle from '@/components/GuideArticle'
import { GUIDES, getGuide } from '@/lib/guides'
import { pageMetadata } from '@/lib/seo'

export const dynamicParams = false

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const g = getGuide(slug)
  return pageMetadata({
    path: `/guides/${g.slug}`,
    title: g.metaTitle,
    description: g.description,
    keywords: g.keywords,
    ogTitle: g.title,
    image: g.image,
  })
}

export default async function GuidePage({ params }) {
  const { slug } = await params
  return <GuideArticle guide={getGuide(slug)} />
}
