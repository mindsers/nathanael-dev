import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'

import Footer from '@/components/Footer'
import Header from '@/components/Header'
import { rawHTMLDefaults } from '@/i18n/utils'
import { pageMetadata } from '@/lib/metadata'
import styles from '@/styles/page.module.css'

type Props = { params: Promise<{ locale: string }> }

const SECTIONS = ['publisher', 'hosting', 'personalData', 'cookies', 'rights', 'property'] as const

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'LegalPage' })

  return pageMetadata(locale, 'legal/', t('meta.title'), t('meta.desc'))
}

export default async function LegalPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations('LegalPage')

  return (
    <div className={styles.container}>
      <main>
        <header>
          <Header />
          <h1 className={styles.title}>{t('title')}</h1>
        </header>
        <div className={styles.legal}>
          {SECTIONS.map(section => (
            <section key={section}>
              <h2>{t(`${section}.title`)}</h2>
              {t.rich(`${section}.text`, rawHTMLDefaults)}
            </section>
          ))}
          <p>{t('updated')}</p>
        </div>
        <Footer />
      </main>
    </div>
  )
}
