import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import Image from 'next/image'

import { Link } from '@/i18n/routing'
import { rawHTMLDefaults } from '@/i18n/utils'
import portrait from '@/images/portrait.jpg'
import { BOOKING, SERVICE_PAGES } from '@/lib/booking'
import { pageMetadata } from '@/lib/metadata'

import styles from './home.module.css'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'Home' })

  return pageMetadata(locale, '', t('meta.title'), t('meta.desc'))
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations('Home')

  return (
    <main>
      <section className={styles.hero}>
        <h1>
          <span>
            {t('title1')}
            <Image className={styles.face} src={portrait} alt="" priority sizes="260px" />
          </span>{' '}
          <span>{t('title2')}</span>
        </h1>
        <div className={styles.heroText}>
          <p>{t('intro')}</p>
          <div className={styles.heroActions}>
            <Link href={BOOKING.developer} className="button">
              {t('book')}
            </Link>
            <Link href="/developer/#portfolio" className="button outline">
              {t('seePortfolio')}
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.services}>
        <h2>{t('services.title')}</h2>
        <ul>
          {SERVICE_PAGES.map(page => (
            <li key={page}>
              <Link href={`/${page}/`}>
                <strong>{t(`services.${page}.name`)}</strong>
                <span>{t(`services.${page}.text`)}</span>
                <span className={styles.price}>{t(`services.${page}.price`)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.quote}>
        <figure>
          <blockquote>
            <p>{t('quote.text')}</p>
          </blockquote>
          <figcaption>{t('quote.author')}</figcaption>
        </figure>
      </section>

      <section className={styles.about}>
        <Image src={portrait} alt="Nathanaël Cherrier" sizes="(max-width: 900px) 90vw, 400px" />
        <div>
          <h2>{t('about.title')}</h2>
          {t.rich('about.text', rawHTMLDefaults)}
        </div>
      </section>

      <section className={styles.contact}>
        <h2>{t('contact.title')}</h2>
        <p>{t('contact.text')}</p>
        <Link href={BOOKING.developer} className="button inverse">
          {t('book')}
        </Link>
      </section>
    </main>
  )
}
