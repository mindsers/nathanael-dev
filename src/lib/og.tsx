import { getTranslations } from 'next-intl/server'
import { ImageResponse } from 'next/og'

const size = { width: 1200, height: 630 }

type Namespace = 'Home' | 'DeveloperPage' | 'TrainerPage' | 'MentorPage' | 'InfluencerPage'

/** The picture shown when a page is shared: the headline of that page. */
export async function shareImage(locale: string, namespace: Namespace) {
  const t = await getTranslations({ locale, namespace })

  return new ImageResponse(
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
      <div style={{ fontSize: 80 }}>{t('title')}</div>
      <div style={{ fontSize: 40, marginTop: 48, color: '#b9b9b9' }}>Nathanaël Cherrier</div>
    </div>,
    size
  )
}
