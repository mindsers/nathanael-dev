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
          background: '#222',
          color: 'white',
        }}
      >
        <div style={{ fontSize: 84 }}>Nathanaël Cherrier.</div>
        <div style={{ fontSize: 48, marginTop: 32, color: '#d6ad60' }}>{t('title')}</div>
      </div>
    ),
    size
  )
}
