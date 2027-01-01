import { getTranslations } from 'next-intl/server'
import { ImageResponse } from 'next/og'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = 'Nathanaël Cherrier'

export default async function OpengraphImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'Home' })

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          padding: 80,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          background: '#0a0a0a',
          color: 'white',
        }}
      >
        <div style={{ fontSize: 88 }}>{t('title1')}</div>
        <div style={{ fontSize: 88 }}>{t('title2')}</div>
        <div style={{ fontSize: 40, marginTop: 48, color: '#b9b9b9' }}>Nathanaël Cherrier</div>
      </div>
    ),
    size
  )
}
