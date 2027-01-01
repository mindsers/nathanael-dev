import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import Image from 'next/image'

import SocialLinks from '@/components/SocialLinks'
import { CommunitySVG } from '@/components/illustrations/CommunitySVG'
import { InstagramSVG } from '@/components/illustrations/InstagramSVG'
import { Link } from '@/i18n/routing'
import { rawHTMLDefaults } from '@/i18n/utils'
import { pageMetadata } from '@/lib/metadata'

import f1Logo from '@/../public/f1.svg'
import awsLogo from '@/../public/aws.svg'
import benqLogo from '@/../public/benq.svg'
import rapydLogo from '@/../public/rapyd.svg'
import ocushieldLogo from '@/../public/ocushield.png'
import whooshLogo from '@/../public/whoosh.jpg'
import gridstudioLogo from '@/../public/gridstudio.jpg'

import styles from '@/styles/page.module.css'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'InfluencerPage' })

  return pageMetadata(locale, 'influencer/', t('meta.title'), t('meta.desc'))
}

const brands = [
  { name: 'Formula 1', logo: f1Logo },
  { name: 'Amazon Web Services', logo: awsLogo },
  { name: 'BenQ Lighting', logo: benqLogo },
  { name: 'Rapyd', logo: rapydLogo },
  { name: 'Ocushield', logo: ocushieldLogo },
  { name: 'Whoosh!', logo: whooshLogo },
  { name: 'GridStudio CC', logo: gridstudioLogo },
]

async function InfluencerPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations('InfluencerPage')
  const quoteURL = 'https://cal.com/nathanael-cherrier/influence-marketing'

  const instagramProducts = [
    {
      id: 'instagramPost',
      price: 150,
    },
    {
      id: 'instagramStory',
      price: 70,
    },
    {
      id: 'instagramReel',
      price: 190,
    },
  ]
  const blogProducts = [
    {
      id: 'linkInsertion',
      price: 50,
    },
    {
      id: 'guestPost',
      price: 150,
    },
    {
      id: 'sponsoredPost',
      price: 300,
    },
  ]

  return (
    <main>
      <header className={styles.hero}>
        <h1 className={styles.title}>{t('title')}</h1>
        <div className={styles.heroActions}>
          <Link href={quoteURL} className="button">
            {t('callToAction')}
          </Link>
          <div className={styles.socials}>
            <SocialLinks networks={['instagram', 'blog', 'twitch', 'twitter', 'linkedin']} />
          </div>
        </div>
      </header>
      <section className={styles.section}>
        <div className={styles.sectionColumn}>
          <div className={styles.insights}>
            {t.rich('instagramSection.insight', rawHTMLDefaults)}
          </div>
          {t.rich('instagramSection.text', rawHTMLDefaults)}
          <p className={styles.actions}>
            <Link className={'button'} href={quoteURL}>
              {t('instagramSection.callToAction')}
            </Link>
          </p>
        </div>
        <div className={styles.svgContainer}>
          <InstagramSVG />
        </div>
      </section>
      <section className={styles.section}>
        <div className={styles.svgContainer}>
          <CommunitySVG />
        </div>
        <div className={styles.sectionColumn}>
          <div className={styles.insights}>
            {t.rich('engagementSection.insight', rawHTMLDefaults)}
          </div>
          {t.rich('engagementSection.text', rawHTMLDefaults)}
          <p className={styles.actions}>
            <Link className={'button'} href={quoteURL}>
              {t('engagementSection.callToAction')}
            </Link>
          </p>
        </div>
      </section>
      <section className={styles.band}>
        <div className={styles.wide}>
          <h2>{t('brands.title')}</h2>
          <p>{t('brands.description')}</p>
          <ul className={styles.brandGrid}>
            {brands.map(({ name, logo }) => (
              <li key={name}>
                <span className={styles.logoTile}>
                  <Image src={logo} alt="" />
                </span>
                {name}
              </li>
            ))}
            <li>
              <Link href={quoteURL} className={styles.logoTile}>
                {t('brands.callToAction')}
              </Link>
            </li>
          </ul>
        </div>
      </section>
      <section className={styles.section}>
        <div className={styles.wide}>
          <h2>{t('pricing.title')}</h2>
          <div className={styles.twoColumnGrid}>
            <ul>
              {instagramProducts.map(product => (
                <li key={product.id} className={styles.priceLine}>
                  <div>
                    <p>
                      <strong>{t(`pricing.products.${product.id}.title`)}</strong>
                    </p>
                    <p>{t(`pricing.products.${product.id}.text`)}</p>
                  </div>
                  <div className={styles.price}>{t('pricing.price', { price: product.price })}</div>
                </li>
              ))}
            </ul>
            <ul>
              {blogProducts.map(product => (
                <li key={product.id} className={styles.priceLine}>
                  <div>
                    <p>
                      <strong>{t(`pricing.products.${product.id}.title`)}</strong>
                    </p>
                    <p>{t(`pricing.products.${product.id}.text`)}</p>
                  </div>
                  <div className={styles.price}>{t('pricing.price', { price: product.price })}</div>
                </li>
              ))}
            </ul>
          </div>
          <p className={styles.details}>{t('pricing.legals1')}</p>
          <p className={styles.details}>{t('pricing.legals2')}</p>
          <p className={styles.actions}>
            <Link className={'button'} href={quoteURL}>
              {t('pricing.callToAction')}
            </Link>
          </p>
        </div>
      </section>
    </main>
  )
}

export default InfluencerPage
