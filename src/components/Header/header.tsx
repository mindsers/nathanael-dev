'use client'
import { useLocale, useTranslations } from 'next-intl'

import { Link, usePathname } from '@/i18n/routing'
import { BOOKING, SERVICE_PAGES } from '@/lib/booking'

import styles from './header.module.css'

export function Header() {
  const t = useTranslations('Header')
  const locale = useLocale()
  const pathname = usePathname()
  const current = SERVICE_PAGES.find(page => pathname.startsWith(`/${page}`))

  return (
    <header className={styles.header}>
      <Link href="/" className={styles.logo}>
        Nathanaël Cherrier
      </Link>
      <nav className={styles.menu}>
        {SERVICE_PAGES.map(page => (
          <Link key={page} href={`/${page}/`} aria-current={page === current ? 'page' : undefined}>
            {t(`menu.${page}`)}
          </Link>
        ))}
      </nav>
      <div className={styles.languages} role="group" aria-label={t('language')}>
        <Link href={pathname} locale="fr" lang="fr" aria-current={locale === 'fr' || undefined}>
          FR
        </Link>
        <Link href={pathname} locale="en" lang="en" aria-current={locale === 'en' || undefined}>
          EN
        </Link>
      </div>
      <Link href={BOOKING[current ?? 'developer']} className={`button ${styles.book}`}>
        <span className={styles.long}>{t(current === 'mentor' ? 'bookMentor' : 'book')}</span>
        <span className={styles.short}>{t('bookShort')}</span>
      </Link>
    </header>
  )
}
