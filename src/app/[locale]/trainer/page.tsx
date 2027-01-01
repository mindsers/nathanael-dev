import { getTranslations, setRequestLocale } from 'next-intl/server'
import type { Metadata } from 'next'

import ExperienceList, { type Experience } from '@/components/ExperienceList'
import FeedbackGrid, { type Feedback } from '@/components/FeedbackGrid'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import SocialLinks from '@/components/SocialLinks'
import { EducatorSVG } from '@/components/illustrations/EducatorSVG'
import { ExpertTeacherSVG } from '@/components/illustrations/ExpertTeacherSVG'
import { ProjectionSVG } from '@/components/illustrations/ProjectionSVG'
import { Link } from '@/i18n/routing'
import { rawHTMLDefaults } from '@/i18n/utils'
import { pageMetadata } from '@/lib/metadata'

import styles from '@/styles/page.module.css'

// Current positions run until today, so refresh the static page daily.
export const revalidate = 86400

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'TrainerPage' })

  return pageMetadata(locale, 'trainer/', t('meta.title'), t('meta.desc'))
}

async function TrainerPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations('TrainerPage')
  const experiences = getExperiences(locale)
  const feedbacks = getFeedbacks(locale)

  const callURL = "https://cal.com/nathanael-cherrier/formation"

  return (
    <div className={styles.container}>
      <main className={styles.main}>
        <header>
          <Header />
          <h1 className={styles.title}>{t('title')}</h1>
          <div className={styles.socials}>
            <SocialLinks networks={['linkedin', 'stackoverflow']} />
            <div className={styles.verticalSeparator} />
            <Link href={callURL} className="button">
              {t('callToAction1')}
            </Link>
          </div>
        </header>
        <section className={styles.section}>
          <div className={styles.svgContainer}>
            <EducatorSVG />
          </div>
          <div className={styles.sectionColumn}>
            <div className={styles.insights}>{t.rich('teachingExpSection.insight', rawHTMLDefaults)}</div>
            {t.rich('teachingExpSection.text', rawHTMLDefaults)}
          </div>
        </section>
        <section className={styles.section}>
          <div className={styles.sectionColumn}>
            <div className={styles.insights}>{t.rich('topicSection.insight', rawHTMLDefaults)}</div>
            {t.rich('topicSection.text', rawHTMLDefaults)}
          </div>
          <div className={styles.svgContainer}>
            <ExpertTeacherSVG />
          </div>
        </section>
        <section className={styles.sectionLight}>
          <div className={styles.sectionResume}>
            <h2>{t('experience.title')}</h2>
            <ExperienceList namespace="TrainerPage" experiences={experiences} />
            <p className={styles.call2ActionText}>{t('experience.callToAction.text')}</p>
            <div className={styles.actions}>
              <Link href="https://linkedin.com/in/mindsers/" className="button inverse">
                {t('experience.callToAction.fallback')}
              </Link>
              <Link href={callURL} className="button inverse">
                {t('experience.callToAction.button')}
              </Link>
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
          <div className={styles.svgContainer}>
            <ProjectionSVG />
          </div>
        </section>
        <section className={styles.sectionLight}>
          <div className={styles.feedbackSection}>
            <h2>{t('feedbacks.title')}</h2>
            <FeedbackGrid namespace="TrainerPage" feedbacks={feedbacks} />
          </div>
        </section>
        <Footer />
      </main>
    </div>
  )
}

export default TrainerPage

function getExperiences(locale: string): Experience[] {
  const needFrench = locale === 'fr'
  const conferenceSkillLabel = needFrench ? 'Conférences' : 'Talks'
  const workshopSkillLabel = needFrench ? 'Atelier' : 'Workshop'
  const trainingSkillLabel = needFrench ? 'Formation' : 'Training'
  const coursSkillLabel = needFrench ? 'Cours' : 'Lecture'

  return [
        {
          title: needFrench ? `Formateur React Native` : `React Native Trainer`,
          company: `École Hexagone`,
          description: needFrench
            ? [
                `Formateur React Native pour des classes de Bac +3. Ecriture des supports de cours. Examens & évaluation des notions acquises.`,
              ]
            : [
                `React Native Trainer for Bachelor of Science (Computer Science) students.
            Writing of course materials. Reviews & evaluation of acquired knowledge.`,
              ],
          skills: [
            'React Native',
            'Expo',
            coursSkillLabel,
            trainingSkillLabel
          ],
          start: '2024-06',
        },
        {
          title: needFrench ? `Formateur React` : `React Trainer`,
          company: `UCLy`,
          description: needFrench
            ? [
                `Formateur React.js et React Native pour des classes de Bac +2 et Bac +3. Ecriture des supports de cours. Examens & évaluation des notions acquises.`,
              ]
            : [
                `React and React Native Trainer for Associate of Science and Bachelor of Science (Computer Science) students.
            Writing of course materials. Reviews & evaluation of acquired knowledge.`,
              ],
          skills: [
            'React.js',
            'React Native',
            'NodeJS',
            'Docker',
            coursSkillLabel,
            trainingSkillLabel
          ],
          start: '2023-01',
          end: '2024-09',
        },
        {
          title: `Javascript Trainer & Mentor`,
          company: `Econocom`,
          description: needFrench
            ? [
                `Rataché à la direction technique du centre de service lyonnais, je participais à la formation continue 
                des développeurs via des atelier, mini-conférence, contenu technique et des formation organisé autour des sujets lié au JavaScript, à l'intégration continue, etc`,
              ]
            : [
                `I was in charge of helping developers learn and grow in their expertise using workshops, technical content and training about JavaScript, continuous integration, etc.`,
              ],
          skills: [
            'CI/CD', 
            'JavaScript', 
            'Docker',
            trainingSkillLabel,
            workshopSkillLabel,
            conferenceSkillLabel,
          ],
          start: '2017-11',
          end: '2018-08',
        },
        {
          title: needFrench ? `Formateur Javascript` : `JavaScript Trainer`,
          company: `ORT Lyon`,
          description: needFrench
            ? [
                `Formateur d'une classe de 14 élèves en 3Csi (Concepteur de systèmes d’Information -
              Bac +3). Ecriture des supports de cours. Examens & évaluation des notions acquises.`,
              ]
            : [
                `Trainer of a class of 14 students in Bachelor of Science (Computer Science).
            Writing of course materials. Reviews & evaluation of acquired knowledge.`,
              ],
          skills: [
            'Javascript ES3-5',
            'Javascript ES6+',
            'jQuery',
            'AngularJS',
            'NodeJS',
            'Docker',
            'ExpressJS',
            'Pug (Jade)',
            coursSkillLabel,
            trainingSkillLabel
          ],
          start: '2017-02',
          end: '2018-01',
        },
      ]
}

function getFeedbacks(locale: string): Feedback[] {
  const needFrench = locale === 'fr'

  return [
        {
          text: needFrench
            ? [
                `"Nathanaël est un développeur comme on n'en fait plus : passionné, précis, et d'une grande maturité. Très pédagogue, il a su m'encadrer pendant mon stage, et me permettre de monter en compétence rapidement et efficacement.`,
                `En ne perdant jamais de vue les bonnes pratiques, il permet à toute l'équipe d'atteindre un code de qualité, et d'utiliser au mieux tous les outils.`,
                `Ressource pour toute l'équipe et même pour d'autres équipes, il prend le temps de toujours faire bien, et a à cœur la réussite des projets."`,
              ]
            : [
                `"Nathanaël is a developer like no other: passionate, precise, and very mature. Very pedagogical, he knew how to supervise me during my internship, and allowed me to develop my skills quickly and efficiently.`,
                `By never losing sight of good practices, he allows the whole team to achieve quality code, and to make the best use of all the tools.`,
                `A resource for the whole team and even for other teams, he takes the time to always do well, and takes the success of projects to heart."`,
              ],
          author: `Clementine`,
          role: `Software Engineer`,
        },
        {
          text: needFrench
            ? [
                `"Nathanaël est une personne passionnée par son métier, pédagogue et très
            sympathique. J'ai travaillé avec lui sur plusieurs projets. Il témoigne d'une
            grande curiosité, même en design.`,
                `Son calme, ses connaissances approfondies et sa bonne humeur en font un collègue
            apprécié.`,
                `Une collaboration designer-développeur comme on en souhaite !"`,
              ]
            : [
                `"Nathanaël is a person passionate about his job, a teacher and very friendly. I worked with him on several projects. He shows great curiosity, even in design.`,
                `His calm, in-depth knowledge and good humor make him a valued colleague.`,
                `A designer-developer collaboration as we wish!"`,
              ],
          author: `Sayuli`,
          role: `UX Designer`,
        },
      ]
}
