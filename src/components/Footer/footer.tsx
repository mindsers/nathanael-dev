'use client'
import { useTranslations } from 'next-intl'

import { openConsent } from '@/components/Consent'
import { Link } from '@/i18n/routing'

import styles from './footer.module.css'

export function Footer() {
  const t = useTranslations('Footer')

  return (
    <footer className={styles.footer}>
      <p suppressHydrationWarning>
        © {t('copyright', { year: String(new Date().getFullYear()) })}
      </p>
      <div className={styles.links}>
        <Link href="/legal/">{t('legal')}</Link>
        <button type="button" onClick={openConsent}>
          {t('cookies')}
        </button>
      </div>
    </footer>
  )
}
