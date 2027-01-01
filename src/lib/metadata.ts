import type { Metadata } from 'next'

/** Metadata shared by every page. `path` is '' for the home page, or e.g. 'developer/'. */
export function pageMetadata(
  locale: string,
  path: string,
  title: string,
  description: string
): Metadata {
  // Each job page has its own picture, because it is often shared on its own.
  const imagePath = path === 'legal/' ? '' : path
  const images = [
    { url: `/${locale}/${imagePath}opengraph-image/`, width: 1200, height: 630, alt: title },
  ]

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/${path}`,
      languages: { en: `/en/${path}`, fr: `/fr/${path}`, 'x-default': `/en/${path}` },
    },
    openGraph: {
      type: 'website',
      siteName: 'Nathanaël Cherrier',
      url: `/${locale}/${path}`,
      locale: locale === 'fr' ? 'fr_FR' : 'en_US',
      title,
      description,
      images,
    },
    twitter: { card: 'summary_large_image', title, description, images },
  }
}
