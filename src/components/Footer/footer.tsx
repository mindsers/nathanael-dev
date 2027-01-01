'use client'
import { useTranslations } from 'next-intl'

import { openConsent } from '@/components/Consent'
import SocialLinks from '@/components/SocialLinks'
import { Link } from '@/i18n/routing'
import { EMAIL, SERVICE_PAGES } from '@/lib/booking'

import styles from './footer.module.css'

export function Footer() {
  const t = useTranslations('Footer')
  const menu = useTranslations('Header.menu')

  return (
    <footer className={styles.footer}>
      <div className={styles.row}>
        <a href={`mailto:${EMAIL}`} className={styles.email}>
          {EMAIL}
        </a>
        <div className={styles.socials}>
          <SocialLinks networks={['linkedin', 'github', 'instagram', 'blog']} />
        </div>
      </div>
      <div className={styles.row}>
        <nav className={styles.links} aria-label={t('menu')}>
          {SERVICE_PAGES.map(page => (
            <Link key={page} href={`/${page}/`}>
              {menu(page)}
            </Link>
          ))}
        </nav>
        <div className={styles.links}>
          <Link href="/legal/">{t('legal')}</Link>
          <button type="button" onClick={openConsent}>
            {t('cookies')}
          </button>
        </div>
      </div>
      <p suppressHydrationWarning>© {t('copyright', { year: String(new Date().getFullYear()) })}</p>
    </footer>
  )
}
