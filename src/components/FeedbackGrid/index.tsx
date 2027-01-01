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
    return <p>{t('feedbacks.fallback')}</p>
  }

  return (
    <div className={`${styles.reviews} ${feedbacks.length < 3 ? styles.fewReviews : ''}`}>
      {feedbacks.map((feedback, fIndex) => (
        <figure className={styles.review} key={fIndex}>
          <blockquote>
            {feedback.text.map((paragraph, pIndex) => (
              <p key={pIndex}>{paragraph}</p>
            ))}
          </blockquote>
          <figcaption>
            <strong>{feedback.author}</strong> {feedback.role}
          </figcaption>
        </figure>
      ))}
    </div>
  )
}
