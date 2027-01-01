import { useLocale, useTranslations } from 'next-intl'

import { currentMonth, formatMonth, getDuration, type YearMonth } from '@/lib/duration'
import styles from '@/styles/page.module.css'

export type Experience = {
  title: string
  company: string
  description: string[]
  skills: string[]
  start: YearMonth
  /** Leave out for a current position. */
  end?: YearMonth
}

type Props = {
  namespace: 'DeveloperPage' | 'TrainerPage'
  experiences: Experience[]
}

export default function ExperienceList({ namespace, experiences }: Props) {
  const t = useTranslations(namespace)
  const locale = useLocale()

  if (experiences.length < 1) {
    return <p className={styles.call2ActionText}>{t('experience.fallback')}</p>
  }

  return experiences.map(({ end = currentMonth(), ...exp }, index) => (
    <div className={styles.sectionCard} key={index}>
      <h3>
        {exp.title} · {exp.company}
      </h3>
      <p className={styles.meta}>
        {formatMonth(exp.start, locale)} - {formatMonth(end, locale)} ·{' '}
        {t('experience.duration', getDuration(exp.start, end))}
      </p>
      {exp.description.map((paragraph, pIndex) => (
        <p key={pIndex}>{paragraph}</p>
      ))}
      <p>
        <span className={styles.skillLabel}>{t('experience.skills')}</span> {exp.skills.join(' · ')}
      </p>
    </div>
  ))
}
