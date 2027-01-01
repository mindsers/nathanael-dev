import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'

import ExperienceSVG from '@/components/illustrations/ExperienceSVG'
import ExpertSVG from '@/components/illustrations/ExpertSVG'
import SocialSVG from '@/components/illustrations/SocialSVG'
import { Link } from '@/i18n/routing'
import { rawHTMLDefaults } from '@/i18n/utils'
import { pageMetadata } from '@/lib/metadata'
import pageStyles from '@/styles/page.module.css'

import styles from './home.module.css'

type Props = { params: Promise<{ locale: string }> }

const PAGES = ['developer', 'trainer', 'influencer', 'mentor'] as const

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'Home' })

  return pageMetadata(locale, '', t('meta.title'), t('meta.desc'))
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations('Home')
  const tMenu = await getTranslations('HomeMenu')

  return (
    <main>
      <section className={styles.hero}>
        <h1 className={styles.title}>
          Nathanaël Cherrier.
          <br /> {t('title')}
        </h1>
        <ul className={styles.menu}>
          {PAGES.map(page => (
            <li key={page}>
              <Link href={`/${page}/`}>
                <strong>{t(`menu.${page}`)}</strong>
                <span>{tMenu(page)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section className={`${pageStyles.section} ${pageStyles.band}`}>
        <div className={pageStyles.sectionColumn}>
          <h2>{t('experienceSection.title')}</h2>
          {t.rich('experienceSection.text', rawHTMLDefaults)}
          <Link className={styles.action} href="/developer/">
            {t('experienceSection.linkText')}
          </Link>
        </div>
        <div className={pageStyles.svgContainer}>
          <ExperienceSVG />
        </div>
      </section>
      <section className={pageStyles.section}>
        <div className={pageStyles.svgContainer}>
          <SocialSVG />
        </div>
        <div className={pageStyles.sectionColumn}>
          <h2>{t('communitySection.title')}</h2>
          {t.rich('communitySection.text', rawHTMLDefaults)}
          <Link className={styles.action} href="/influencer/">
            {t('communitySection.linkText')}
          </Link>
        </div>
      </section>
      <section className={`${pageStyles.section} ${pageStyles.band}`}>
        <div className={pageStyles.sectionColumn}>
          <h2>{t('coachingSection.title')}</h2>
          <p>{t('coachingSection.text')}</p>
          <Link className={styles.action} href="/mentor/">
            {t('coachingSection.linkText')}
          </Link>
        </div>
        <div className={pageStyles.svgContainer}>
          <ExpertSVG />
        </div>
      </section>
    </main>
  )
}
