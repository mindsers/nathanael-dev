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
    return <p>{t('experience.fallback')}</p>
  }

  return (
    <ol className={styles.experiences}>
      {experiences.map((exp, index) => (
        <li className={styles.experience} key={index}>
          <div className={styles.period}>
            {formatMonth(exp.start, locale)} –{' '}
            {exp.end ? formatMonth(exp.end, locale) : t('experience.today')}{' '}
            <span>
              {t('experience.duration', getDuration(exp.start, exp.end ?? currentMonth()))}
            </span>
          </div>
          <div>
            <h3>{exp.title}</h3>
            <p className={styles.company}>{exp.company}</p>
            {exp.description.map((paragraph, pIndex) => (
              <p key={pIndex}>{paragraph}</p>
            ))}
            <p className={styles.skills}>
              {t('experience.skills')} {exp.skills.join(', ')}
            </p>
          </div>
        </li>
      ))}
    </ol>
  )
}
