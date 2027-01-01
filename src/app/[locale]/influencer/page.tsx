import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import Image from 'next/image'

import Footer from '@/components/Footer'
import Header from '@/components/Header'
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
    <div className={styles.container}>
      <main className={styles.main}>
        <header>
          <Header />
          <h1 className={styles.title}>{t('title')}</h1>
          <div className={styles.socials}>
            <SocialLinks networks={['instagram', 'blog', 'twitch', 'twitter', 'linkedin']} />
            <div className={styles.verticalSeparator} />
            <Link href={quoteURL} className="button">
              {t('callToAction')}
            </Link>
          </div>
        </header>
        <section className={styles.section}>
          <div className={styles.sectionColumn}>
            <div className={styles.insights}>{t.rich('instagramSection.insight', rawHTMLDefaults)}</div>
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
            <div className={styles.insights}>{t.rich('engagementSection.insight', rawHTMLDefaults)}</div>
            {t.rich('engagementSection.text', rawHTMLDefaults)}
            <p className={styles.actions}>
              <Link className={'button'} href={quoteURL}>
                {t('engagementSection.callToAction')}
              </Link>
            </p>
          </div>
        </section>
        <section className={styles.sectionLight}>
          <div className={styles.brandSection}>
            <h2>{t('brands.title')}</h2>
            <p>{t('brands.description')}</p>
            <div className={styles.brandGrid}>
              <div className={styles.brandContainer}>
                <span className={styles.logoContainer}>
                  <Image className={styles.logo} src={f1Logo} alt="Formula 1" />
                </span>
                Formula 1
              </div>
              <div className={styles.brandContainer}>
                <span className={styles.logoContainer}>
                  <Image className={styles.logo} src={awsLogo} alt="Amazon Web Services" />
                </span>
                Amazon Web Services
              </div>
              <div className={styles.brandContainer}>
                <span className={styles.logoContainer}>
                  <Image className={styles.logo} src={benqLogo} alt="BenQ Lighting" />
                </span>
                BenQ Lighting
              </div>
              <div className={styles.brandContainer}>
                <span className={styles.logoContainer}>
                  <Image className={styles.logo} src={rapydLogo} alt="Rapyd" />
                </span>
                Rapyd
              </div>
              <div className={styles.brandContainer}>
                <span className={styles.logoContainer}>
                  <Image className={styles.logo} src={ocushieldLogo} alt="Ocushield" />
                </span>
                Ocushield
              </div>
              <div className={styles.brandContainer}>
                <span className={styles.logoContainer}>
                  <Image className={styles.logo} src={whooshLogo} alt="Whoosh!" />
                </span>
                Whoosh!
              </div>
              <div className={styles.brandContainer}>
                <span className={styles.logoContainer}>
                  <Image className={styles.logo} src={gridstudioLogo} alt="GridStudio CC" />
                </span>
                GridStudio CC
              </div>
            </div>
            <p className={styles.actions}>
              <Link className={'button inverse'} href={quoteURL}>
                {t('brands.callToAction')}
              </Link>
            </p>
          </div>
        </section>
        <section className={styles.section}>
          <div className={styles.pricingSection}>
            <header>
              <h2>{t('pricing.title')}</h2>
            </header>
            <div className={styles.twoColumnGrid}>
              <ul className={styles.instagram}>
                {instagramProducts.map(product => (
                  <li key={product.id} className={styles.priceLine}>
                    <div>
                      <p>
                        <strong>{t(`pricing.products.${product.id}.title`)}</strong>
                      </p>
                      <p>{t(`pricing.products.${product.id}.text`)}</p>
                    </div>
                    <div>{t('pricing.price', { price: product.price })}</div>
                  </li>
                ))}
              </ul>
              <ul className={styles.mindsersBlog}>
                {blogProducts.map(product => (
                  <li key={product.id} className={styles.priceLine}>
                    <div>
                      <p>
                        <strong>{t(`pricing.products.${product.id}.title`)}</strong>
                      </p>
                      <p>{t(`pricing.products.${product.id}.text`)}</p>
                    </div>
                    <div>{t('pricing.price', { price: product.price })}</div>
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
      <Footer />
    </div>
  )
}

export default InfluencerPage
