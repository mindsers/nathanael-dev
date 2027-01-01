import { useTranslations } from 'next-intl'

import styles from '@/styles/page.module.css'

export type Feedback = { text: string[]; author: string; role: string }

type Props = {
  namespace: 'DeveloperPage' | 'TrainerPage' | 'MentorPage'
  feedbacks: Feedback[]
}

export default function FeedbackGrid({ namespace, feedbacks }: Props) {
  const t = useTranslations(namespace)

  if (feedbacks.length < 1) {
    return <p className={styles.call2ActionText}>{t('feedbacks.fallback')}</p>
  }

  return (
    <div className={styles.feedbackGrid}>
      {feedbacks.map((feedback, fIndex) => (
        <div className={styles.sectionCard} key={fIndex}>
          {feedback.text.map((paragraph, pIndex) => (
            <p key={pIndex}>{paragraph}</p>
          ))}
          <p className={styles.author}>
            <strong>
              {feedback.author} · {feedback.role}
            </strong>
          </p>
        </div>
      ))}
    </div>
  )
}
