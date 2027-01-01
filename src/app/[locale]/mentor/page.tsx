import { getTranslations, setRequestLocale } from 'next-intl/server'
import Image from 'next/image'
import type { Metadata } from 'next'

import FeedbackGrid, { type Feedback } from '@/components/FeedbackGrid'
import SocialLinks from '@/components/SocialLinks'
import { Link } from '@/i18n/routing'
import { rawHTMLDefaults } from '@/i18n/utils'
import portrait from '@/images/portrait.jpg'
import { pageMetadata } from '@/lib/metadata'

import styles from '@/styles/page.module.css'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'MentorPage' })

  return pageMetadata(locale, 'mentor/', t('meta.title'), t('meta.desc'))
}

async function MentorPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations('MentorPage')
  const feedbacks = getFeedbacks(locale)

  const callURL = 'https://cal.com/nathanael-cherrier/coaching'

  return (
    <main>
      <header className={styles.hero}>
        <div>
          <h1 className={styles.title}>{t('title')}</h1>
          <div className={styles.heroActions}>
            <Link href={callURL} className="button">
              {t('callToAction1')}
            </Link>
            <div className={styles.socials}>
              <SocialLinks networks={['linkedin', 'stackoverflow']} />
            </div>
          </div>
        </div>
        <Image
          className={styles.portrait}
          src={portrait}
          alt="Nathanaël Cherrier"
          priority
          sizes="(max-width: 900px) 50vw, 360px"
        />
      </header>
      <section className={styles.section}>
        <div className={styles.sectionColumn}>
          <div className={styles.insights}>
            {t.rich('teachingExpSection.insight', rawHTMLDefaults)}
          </div>
          {t.rich('teachingExpSection.text', rawHTMLDefaults)}
        </div>
      </section>
      <section className={styles.section}>
        <div className={styles.sectionColumn}>
          <div className={styles.insights}>{t.rich('topicSection.insight', rawHTMLDefaults)}</div>
          {t.rich('topicSection.text', rawHTMLDefaults)}
        </div>
      </section>
      <section className={styles.section}>
        <div className={styles.topics}>
          <h2>{t('topics.title')}</h2>
          <p>{t('topics.list')}</p>
        </div>
      </section>
      <section className={styles.band}>
        <div>
          <FeedbackGrid namespace="MentorPage" feedbacks={feedbacks} />
          <div className={styles.cta}>
            <p>{t('feedbacks.callToAction.text')}</p>
            <div className={styles.actions}>
              <Link className={'button inverse'} href={callURL}>
                {t('feedbacks.callToAction.button')}
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className={styles.section}>
        <div className={styles.sectionColumn}>
          <div className={styles.insights}>{t.rich('TJMSection.insight', rawHTMLDefaults)}</div>
          {t.rich('TJMSection.text', rawHTMLDefaults)}
          <p className={styles.actions}>
            <Link className={'button'} href={callURL}>
              {t('TJMSection.callToAction')}
            </Link>
          </p>
        </div>
      </section>
    </main>
  )
}

export default MentorPage

function getFeedbacks(locale: string): Feedback[] {
  const needFrench = locale === 'fr'

  return [
    {
      highlight: needFrench
        ? `Ces discussions sont toujours enrichissantes et me permettent d’affiner mon expertise.`
        : `These discussions are always enriching and help me refine my expertise.`,
      text: needFrench
        ? [
            `"J’ai eu le plaisir d’échanger avec Nathanaël Cherrier sur des sujets tech passionnants : 1/ le choix des technologies les plus adaptées à mon projet, 2/ l’architecture logicielle et ses impacts sur la scalabilité, 3/ aligner le code à 100 % avec les besoins du client. Ces discussions sont toujours enrichissantes et me permettent d’affiner mon expertise. Être entouré de développeurs qualifiés et bienveillants, c’est une vraie force pour progresser continuellement."`,
          ]
        : [
            `"I had the pleasure of discussing exciting tech topics with Nathanaël Cherrier: 1/ choosing the most suitable technologies for my project, 2/ exploring software architecture and its impact on scalability, 3/ aligning the code 100% with the client's needs. These discussions are always enriching and help me refine my expertise. Being surrounded by highly qualified and supportive developers is a true asset for continuous progress."`,
          ],
      author: 'Vincent',
      role: 'Freelance Developer',
    },
    {
      highlight: needFrench
        ? `Je trouve que tu as su cerner la posture dans laquelle je suis dans l’équipe et l’environnement actuel.`
        : `I feel that you were able to understand my current role within the team and the surrounding environment.`,
      text: needFrench
        ? [
            `"J’ai beaucoup apprécié la session de mentoring. Je trouve que tu as su cerner la posture dans laquelle je suis dans l’équipe et l’environnement actuel."`,
          ]
        : [
            `"I really appreciated the mentoring session. I feel that you were able to understand my current role within the team and the surrounding environment."`,
          ],
      author: 'Valérie',
      role: 'Freelance Developer',
    },
  ]
}
