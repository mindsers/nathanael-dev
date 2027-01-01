import { useLocale, useTranslations } from 'next-intl'
import Image, { type StaticImageData } from 'next/image'

import { rawHTMLDefaults } from '@/i18n/utils'
import blog from '@/images/blog.webp'
import cellierEn from '@/images/cellier-en.svg'
import cellierFr from '@/images/cellier-fr.svg'
import codes from '@/images/codes.webp'
import configfile from '@/images/configfile.webp'
import ferpection from '@/images/ferpection.webp'
import kortek from '@/images/kortek.webp'
import mindsersit from '@/images/mindsersit.webp'
import ohmyharness from '@/images/ohmyharness.webp'
import tokensEn from '@/images/tokens-en.webp'
import tokensFr from '@/images/tokens-fr.webp'
import travelAndFood from '@/images/travel-and-food.webp'
import unitaeEn from '@/images/unitae-en.webp'
import unitaeFr from '@/images/unitae-fr.webp'

import styles from './portfolio.module.css'

type Project = {
  id: string
  name: string
  url: string
  image?: StaticImageData | { fr: StaticImageData; en: StaticImageData }
  className?: string
}

const GROUPS: { id: string; projects: Project[] }[] = [
  {
    id: 'saas',
    projects: [
      {
        id: 'unitae',
        name: 'Unitae',
        url: 'https://unitae.app/',
        image: { fr: unitaeFr, en: unitaeEn },
        className: styles.unitae,
      },
      {
        id: 'tokens',
        name: 'Tokens On Me',
        url: 'https://tokens-on.me/',
        image: { fr: tokensFr, en: tokensEn },
        className: styles.tokens,
      },
      {
        id: 'cellier',
        name: 'MyCellier',
        url: 'https://mycellier.app/',
        image: { fr: cellierFr, en: cellierEn },
        className: styles.cellier,
      },
      {
        id: 'ferpection',
        name: 'Ferpection',
        // Redirects to UNGUESS, which bought Ferpection.
        url: 'https://ferpection.com/',
        image: ferpection,
        className: styles.ferpection,
      },
    ],
  },
  {
    id: 'sites',
    projects: [
      {
        id: 'travelAndFood',
        name: 'Travel & Food',
        url: 'https://travel-and-food.com/',
        image: travelAndFood,
        className: styles.wide,
      },
      { id: 'blog', name: 'Mindsers Blog', url: 'https://mindsers.blog/', image: blog },
      { id: 'mindsersit', name: 'MindsersIT', url: 'https://mindsers.it/', image: mindsersit },
      { id: 'kortek', name: 'Kørtek Capital', url: 'https://kortek-capital.fr/', image: kortek },
      { id: 'codes', name: 'mindsers.codes', url: 'https://mindsers.codes/', image: codes },
    ],
  },
  {
    id: 'cli',
    projects: [
      {
        id: 'ohmyharness',
        name: 'oh my harness',
        url: 'https://ohmyharness.sh/',
        image: ohmyharness,
      },
      { id: 'configfile', name: 'configfile', url: 'https://configfile.sh/', image: configfile },
    ],
  },
  {
    id: 'games',
    projects: [
      {
        id: 'daysWeKept',
        name: 'The Days We Kept',
        url: 'https://bsky.app/profile/thedayswekept.com',
      },
      { id: 'quietEmpire', name: 'Quiet Empire', url: 'https://bsky.app/profile/quietempire.app' },
    ],
  },
]

export default function Portfolio() {
  const t = useTranslations('Portfolio')
  const locale = useLocale() === 'fr' ? 'fr' : 'en'

  return (
    <section className={styles.portfolio} id="portfolio">
      <h2>{t('title')}</h2>
      {GROUPS.map(({ id, projects }) => (
        <div key={id} className={styles.group}>
          <div className={styles.label}>
            <h3>{t(`${id}.title`)}</h3>
            {t.rich(`${id}.text`, {
              ...rawHTMLDefaults,
              a: chunks => <a href="https://mindsers.it/">{chunks}</a>,
            })}
          </div>
          <ul className={styles.projects}>
            {projects.map(({ id: project, name, url, image, className = '' }) => (
              <li key={project} className={className}>
                <a href={url}>
                  {image && (
                    <span className={styles.visual}>
                      <Image
                        src={'fr' in image ? image[locale] : image}
                        alt=""
                        sizes="(max-width: 900px) 90vw, 60vw"
                      />
                    </span>
                  )}
                  <strong>{name}</strong>
                  <span>{t(`${id}.${project}`)}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  )
}
