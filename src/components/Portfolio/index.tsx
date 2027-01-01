import { useLocale, useTranslations } from 'next-intl'
import Image, { type StaticImageData } from 'next/image'

import blog from '@/images/blog.webp'
import cellierEn from '@/images/cellier-en.svg'
import cellierFr from '@/images/cellier-fr.svg'
import changelog from '@/images/changelog-reader.webp'
import codes from '@/images/codes.webp'
import configfile from '@/images/configfile.webp'
import daysWeKept from '@/images/days-we-kept.webp'
import ferpection from '@/images/ferpection.webp'
import kortek from '@/images/kortek.webp'
import mindsersit from '@/images/mindsersit.webp'
import ohmyharness from '@/images/ohmyharness.webp'
import quietEmpire from '@/images/quiet-empire.webp'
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
  tech: string
  image: StaticImageData | { fr: StaticImageData; en: StaticImageData }
  className?: string
}

const GROUPS: { id: string; projects: Project[] }[] = [
  {
    id: 'saas',
    projects: [
      {
        id: 'unitae',
        name: 'Unitae',
        tech: 'React, TypeScript, Prisma, MapLibre, Kubernetes',
        url: 'https://unitae.app/',
        image: { fr: unitaeFr, en: unitaeEn },
        className: styles.unitae,
      },
      {
        id: 'tokens',
        name: 'Tokens On Me',
        tech: 'React, NestJS, Kubernetes',
        url: 'https://tokens-on.me/',
        image: { fr: tokensFr, en: tokensEn },
        className: styles.tokens,
      },
      {
        id: 'cellier',
        name: 'MyCellier',
        tech: 'React, NestJS, Kubernetes',
        url: 'https://mycellier.app/',
        image: { fr: cellierFr, en: cellierEn },
        className: styles.cellier,
      },
      {
        id: 'ferpection',
        name: 'Ferpection',
        tech: 'React, JavaScript, Apollo GraphQL, VictoryJS',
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
        tech: 'Ghost, Handlebars',
        url: 'https://travel-and-food.com/',
        image: travelAndFood,
        className: styles.wide,
      },
      {
        id: 'blog',
        name: 'Mindsers Blog',
        tech: 'Ghost, Handlebars',
        url: 'https://mindsers.blog/',
        image: blog,
      },
      {
        id: 'mindsersit',
        name: 'MindsersIT',
        tech: 'Ghost, Handlebars',
        url: 'https://mindsers.it/',
        image: mindsersit,
      },
      {
        id: 'kortek',
        name: 'Kørtek Capital',
        tech: 'React, TypeScript, Vite',
        url: 'https://kortek-capital.fr/',
        image: kortek,
      },
      {
        id: 'codes',
        name: 'mindsers.codes',
        tech: 'HTML, CSS',
        url: 'https://mindsers.codes/',
        image: codes,
      },
    ],
  },
  {
    id: 'cli',
    projects: [
      {
        id: 'ohmyharness',
        name: 'oh my harness',
        tech: 'Rust, Docker, Git',
        url: 'https://ohmyharness.sh/',
        image: ohmyharness,
      },
      {
        id: 'configfile',
        name: 'configfile',
        tech: 'TypeScript, Node.js, Git',
        url: 'https://configfile.sh/',
        image: configfile,
      },
      {
        id: 'changelog',
        name: 'Changelog Reader',
        tech: 'TypeScript, Node.js, GitHub Actions',
        url: 'https://github.com/mindsers/changelog-reader-action',
        image: changelog,
        className: styles.wide,
      },
    ],
  },
  {
    id: 'games',
    projects: [
      {
        id: 'daysWeKept',
        name: 'The Days We Kept',
        tech: 'Godot, GDScript, Blender',
        url: 'https://bsky.app/profile/thedayswekept.com',
        image: daysWeKept,
      },
      {
        id: 'quietEmpire',
        name: 'Quiet Empire',
        tech: 'Swift, SwiftUI, NestJS, PostgreSQL, Redis',
        url: 'https://bsky.app/profile/quietempire.app',
        image: quietEmpire,
      },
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
            <p>{t(`${id}.text`)}</p>
          </div>
          <ul className={styles.projects}>
            {projects.map(({ id: project, name, url, tech, image, className = '' }) => (
              <li key={project} className={className}>
                <a href={url}>
                  <span className={styles.visual}>
                    <Image
                      src={'fr' in image ? image[locale] : image}
                      alt=""
                      sizes="(max-width: 900px) 90vw, 60vw"
                    />
                  </span>
                  <strong>{name}</strong>
                  <span>{t(`${id}.${project}`)}</span>
                  <span className={styles.tech}>
                    <span className={styles.srOnly}>{t('technologies')} </span>
                    {tech}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  )
}
