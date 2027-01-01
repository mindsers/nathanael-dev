import { useLocale, useTranslations } from 'next-intl'

import styles from '@/styles/page.module.css'

/** `highlight` is one sentence of `text`, word for word. */
export type Feedback = { highlight: string; text: string[]; author: string; role: string }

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

  // With enough reviews, the first one stays on the left while the others scroll.
  const lead = feedbacks.length > 2 ? feedbacks[0] : undefined
  const list = lead ? feedbacks.slice(1) : feedbacks
  const others = list.slice(VISIBLE)
  const labels = { full: t('feedbacks.full'), close: t('feedbacks.close') }

  return (
    <div className={styles.reviews}>
      <div className={`${styles.reviewsLead} ${lead ? styles.withQuote : ''}`}>
        <h2>{t('feedbacks.title')}</h2>
        {lead && <Review feedback={lead} labels={labels} />}
      </div>
      <div className={styles.reviewsList}>
        {list.slice(0, VISIBLE).map(feedback => (
          <Review key={feedback.author} feedback={feedback} labels={labels} />
        ))}
        {others.length > 0 && (
          <details className={styles.moreReviews}>
            <summary>{t('feedbacks.more', { count: others.length })}</summary>
            {others.map(feedback => (
              <Review key={feedback.author} feedback={feedback} labels={labels} />
            ))}
          </details>
        )}
      </div>
    </div>
  )
}

type ReviewProps = { feedback: Feedback; labels: { full: string; close: string } }

function Review({ feedback: { highlight, text, author, role }, labels }: ReviewProps) {
  const [open, close] = useLocale() === 'fr' ? ['«\u00a0', '\u00a0»'] : ['“', '”']

  return (
    <article className={styles.review}>
      <blockquote>
        {open}
        {highlight}
        {close}
      </blockquote>
      <details>
        <summary>
          <span>
            <strong>{author}</strong>, {role}
          </span>
          <span className={styles.toggle}>
            <span>{labels.full}</span>
            <span>{labels.close}</span>
          </span>
        </summary>
        {text.map((paragraph, index) => (
          <p key={index}>{paragraph.replace(/^"|"$/g, '')}</p>
        ))}
      </details>
    </article>
  )
}
