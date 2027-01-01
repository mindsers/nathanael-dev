import { shareImage } from '@/lib/og'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = 'Nathanaël Cherrier'

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  return shareImage((await params).locale, 'InfluencerPage')
}
