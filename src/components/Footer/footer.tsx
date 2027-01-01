'use client'
import { useTranslations } from 'next-intl'

import { openConsent } from '@/components/Consent'
import { Link, usePathname } from '@/i18n/routing'

import styles from './footer.module.css'

export function Footer() {
  const t = useTranslations('Footer')
  const pathname = usePathname()

  return (
    <footer className={styles.footer}>
      <p>
        <Link href={pathname} locale="fr">
          🇫🇷 French
        </Link>
        {' - '}
        <Link href={pathname} locale="en">
          🇺🇸 English
        </Link>
      </p>
      <p suppressHydrationWarning>
        &copy;{t('copyright', { year: String(new Date().getFullYear()) })}
      </p>
      <p>
        <Link href="/legal/" className={styles.legal}>
          {t('legal')}
        </Link>
        {' - '}
        <button type="button" className={styles.cookies} onClick={openConsent}>
          {t('cookies')}
        </button>
      </p>
    </footer>
  )
}
