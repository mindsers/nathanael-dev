'use client'
import { useLocale, useTranslations } from 'next-intl'

import { Link, usePathname } from '@/i18n/routing'

import styles from './header.module.css'

const PAGES = ['developer', 'trainer', 'influencer', 'mentor'] as const

export function Header() {
  const t = useTranslations('Header')
  const locale = useLocale()
  const pathname = usePathname()

  return (
    <header className={styles.header}>
      <Link href="/" className={styles.logo}>
        Nathanaël Cherrier
      </Link>
      <nav className={styles.menu}>
        {PAGES.map(page => (
          <Link
            key={page}
            href={`/${page}/`}
            aria-current={pathname.startsWith(`/${page}`) ? 'page' : undefined}
          >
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
    </header>
  )
}
