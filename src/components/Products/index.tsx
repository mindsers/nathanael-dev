import { useLocale, useTranslations } from 'next-intl'
import Image from 'next/image'

import cellierEn from '@/images/cellier-en.svg'
import cellierFr from '@/images/cellier-fr.svg'
import tokensEn from '@/images/tokens-en.webp'
import tokensFr from '@/images/tokens-fr.webp'
import unitaeEn from '@/images/unitae-en.webp'
import unitaeFr from '@/images/unitae-fr.webp'

import styles from './products.module.css'

const PRODUCTS = [
  {
    id: 'unitae',
    name: 'Unitae',
    url: 'https://unitae.app/',
    stack: 'React, Prisma, Kubernetes',
    image: { fr: unitaeFr, en: unitaeEn },
  },
  {
    id: 'tokens',
    name: 'Tokens On Me',
    url: 'https://tokens-on.me/',
    stack: 'React, NestJS, Kubernetes',
    image: { fr: tokensFr, en: tokensEn },
  },
  {
    id: 'cellier',
    name: 'MyCellier',
    url: 'https://mycellier.app/',
    stack: 'React, NestJS, Kubernetes',
    image: { fr: cellierFr, en: cellierEn },
  },
] as const

export default function Products() {
  const t = useTranslations('Products')
  const locale = useLocale() === 'fr' ? 'fr' : 'en'

  return (
    <section className={styles.products} id="products">
      <div className={styles.intro}>
        <h2>{t('title')}</h2>
        <p>{t('text')}</p>
      </div>
      <ul className={styles.list}>
        {PRODUCTS.map(({ id, name, url, stack, image }) => (
          <li key={id} className={`${styles.panel} ${styles[id]}`}>
            <div className={styles.text}>
              <h3>{name}</h3>
              <p>{t(id)}</p>
              <p className={styles.stack}>{stack}</p>
              <a href={url} className={styles.visit}>
                {t('visit', { name })}
              </a>
            </div>
            <div className={styles.visual}>
              <Image
                src={image[locale]}
                alt={t('screenshot', { name })}
                sizes="(max-width: 900px) 90vw, 60vw"
              />
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
