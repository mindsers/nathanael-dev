import { useTranslations } from 'next-intl'

import styles from '@/styles/page.module.css'

export type Feedback = { text: string[]; author: string; role: string }

// The others stay one click away, so the page does not get too long.
const VISIBLE = 4

type Props = {
  namespace: 'DeveloperPage' | 'TrainerPage' | 'MentorPage'
  feedbacks: Feedback[]
}

export default function FeedbackGrid({ namespace, feedbacks }: Props) {
  const t = useTranslations(namespace)

  if (feedbacks.length < 1) {
    return <p>{t('feedbacks.fallback')}</p>
  }

  const first = feedbacks.slice(0, VISIBLE)
  const others = feedbacks.slice(VISIBLE)

  return (
    <>
      <Reviews feedbacks={first} />
      {others.length > 0 && (
        <details className={styles.moreReviews}>
          <summary>{t('feedbacks.more', { count: others.length })}</summary>
          <Reviews feedbacks={others} />
        </details>
      )}
    </>
  )
}

function Reviews({ feedbacks }: { feedbacks: Feedback[] }) {
  return (
    <div className={styles.reviews}>
      {feedbacks.map((feedback, fIndex) => (
        <figure className={styles.review} key={fIndex}>
          <blockquote>
            {feedback.text.map((paragraph, pIndex) => (
              <p key={pIndex}>{paragraph.replace(/^"|"$/g, '')}</p>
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
