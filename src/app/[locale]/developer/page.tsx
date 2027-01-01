import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'

import ExperienceList, { type Experience } from '@/components/ExperienceList'
import FeedbackGrid, { type Feedback } from '@/components/FeedbackGrid'
import Portfolio from '@/components/Portfolio'
import SocialLinks from '@/components/SocialLinks'
import { Link } from '@/i18n/routing'
import { rawHTMLDefaults } from '@/i18n/utils'
import { pageMetadata } from '@/lib/metadata'

import styles from '@/styles/page.module.css'

// Current positions run until today, so refresh the static page daily.
export const revalidate = 86400

// Most posts exist in one language only, so the links are in the messages too.
const ARTICLES = ['first', 'second', 'third'] as const

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'DeveloperPage' })

  return pageMetadata(locale, 'developer/', t('meta.title'), t('meta.desc'))
}

async function DeveloperPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations('DeveloperPage')
  const experiences = getExperiences(locale)
  const feedbacks = getFeedbacks(locale)

  const callURL = 'https://cal.com/nathanael-cherrier/development'

  return (
    <main>
      <header className={styles.hero}>
        <h1 className={styles.title}>{t('title')}</h1>
        <div className={styles.heroActions}>
          <Link href={callURL} className="button">
            {t('callToAction1')}
          </Link>
          <div className={styles.socials}>
            <SocialLinks networks={['linkedin', 'github', 'stackoverflow', 'collective']} />
          </div>
        </div>
      </header>
      <section className={styles.section}>
        <div className={styles.sectionColumn}>
          <div className={styles.insights}>{t.rich('webSection.insight', rawHTMLDefaults)}</div>
          {t.rich('webSection.text', rawHTMLDefaults)}
        </div>
      </section>
      <section className={styles.section}>
        <div className={styles.sectionColumn}>
          <div className={styles.insights}>{t.rich('mobileSection.insight', rawHTMLDefaults)}</div>
          {t.rich('mobileSection.text', rawHTMLDefaults)}
        </div>
      </section>
      <section className={styles.section}>
        <div className={styles.sectionColumn}>
          <div className={styles.insights}>{t.rich('aiSection.insight', rawHTMLDefaults)}</div>
          {t.rich('aiSection.text', {
            ...rawHTMLDefaults,
            omh: name => (
              <Link className={styles.textLink} href="https://ohmyharness.sh/">
                {name}
              </Link>
            ),
            tom: name => (
              <Link className={styles.textLink} href="https://tokens-on.me/">
                {name}
              </Link>
            ),
          })}
        </div>
      </section>
      <section className={styles.section}>
        <div className={styles.sectionColumn}>
          <div className={styles.insights}>
            <h2>{t('articles.title')}</h2>
            <p>{t('articles.text')}</p>
          </div>
          <ul className={styles.articles}>
            {ARTICLES.map(id => (
              <li key={id}>
                <a href={t(`articles.${id}.url`)}>
                  <strong>{t(`articles.${id}.name`)}</strong>
                  <span>{t(`articles.${id}.text`)}</span>
                </a>
              </li>
            ))}
          </ul>
          <p>
            <a className={styles.textLink} href="https://mindsers.blog/">
              {t('articles.all')}
            </a>
          </p>
        </div>
      </section>
      <section className={styles.band}>
        <div>
          <h2>{t('experience.title')}</h2>
          <ExperienceList namespace="DeveloperPage" experiences={experiences} />
          <div className={styles.cta}>
            <p>{t('experience.callToAction.text')}</p>
            <div className={styles.actions}>
              <Link href="https://linkedin.com/in/mindsers/" className="button inverse outline">
                {t('experience.callToAction.fallback')}
              </Link>
              <Link href={callURL} className="button inverse">
                {t('experience.callToAction.button')}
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
            <Link className={'button'} href={'https://mindsers.it/'}>
              {t('TJMSection.callToAction')}
            </Link>
            <Link className={'button outline'} href={callURL}>
              {t('TJMSection.fallbackAction')}
            </Link>
          </p>
        </div>
      </section>
      <Portfolio />
      <section className={styles.band}>
        <div>
          <FeedbackGrid namespace="DeveloperPage" feedbacks={feedbacks} />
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
    </main>
  )
}

export default DeveloperPage

function getExperiences(locale: string): Experience[] {
  const needFrench = locale === 'fr'
  const englishSkillLabel = needFrench ? 'Anglais' : 'English'
  const architectureSkillLabel = needFrench ? 'Architecture logicielle' : 'Software Architecture'

  return [
    {
      title: `Senior Full-Stack Engineer, AI Products`,
      company: `Sanofi`,
      description: needFrench
        ? [
            `Je développe une application interne avec un agent IA sur mesure. Je m'occupe du backend, du frontend, de l'architecture et du DevOps, et je conçois la partie IA avec les data scientists.`,
            `Je travaille dans une équipe de seniors, avec des profils data, produit et développement.`,
          ]
        : [
            `I'm building an internal application with a custom AI agent. I work on the backend, the frontend, the architecture and the DevOps side, and I design the AI part with the data scientists.`,
            `I'm part of a team of seniors, with data, product and software engineering profiles.`,
          ],
      skills: [
        needFrench ? 'Agents IA' : 'AI Agents',
        'SaaS',
        'Backend',
        'Frontend',
        'DevOps',
        architectureSkillLabel,
      ],
      start: '2025-07',
    },
    {
      title: `Chief Technology Officer`,
      company: `Steply`,
      description: needFrench
        ? [
            `Direction technique et développement de la plateforme : des applications mobiles natives et plusieurs services web, le tout sur Docker et Kubernetes.`,
          ]
        : [
            `Design and development of Steply: native mobile applications and several web services running on Kubernetes.`,
          ],
      skills: [
        'Swift',
        'SwiftUI',
        'Kotlin',
        'Jetpack Compose',
        'React.js',
        architectureSkillLabel,
        'Remix',
      ],
      start: '2023-02',
      end: '2026-12',
    },
    {
      title: `Lead Software Engineer`,
      company: `Ferpection`,
      description: needFrench
        ? [
            `Développement de la plateforme de tests et de recherche utilisateur, et des outils internes, avec React et VictoryJS.`,
          ]
        : [
            `Built the frontend of the user research platform and some of the internal tools used at Ferpection.`,
            `Built no-code automations using Zapier.`,
          ],
      skills: [
        englishSkillLabel,
        'React.js',
        'Apollo GraphQL',
        architectureSkillLabel,
        'JavaScript',
      ],
      start: '2018-09',
      end: '2023-01',
    },
    {
      title: `Javascript & iOS Software Engineer, DevOps`,
      company: `Econocom`,
      description: needFrench
        ? [
            `Référent mobile et JavaScript du centre de service. J'intervenais sur la conception, le chiffrage, l'architecture et le développement des projets iOS et JavaScript (front, back et fullstack).`,
            `Côté DevOps, j'ai mis en place l'intégration et le déploiement continus, et accompagné les développeurs sur Git, Docker et GitLab CI.`,
          ]
        : [
            `Go-to person for mobile and JavaScript at the service center. I worked on the design, costing, architecture and development of iOS and JavaScript projects (front, back and fullstack).`,
            `On the DevOps side, I set up continuous integration and deployment, and helped developers with Git, Docker and GitLab CI.`,
          ],
      skills: ['Angular', 'Swift', 'Objective-C', architectureSkillLabel, 'JavaScript'],
      start: '2015-11',
      end: '2018-08',
    },
    {
      title: `Web Developer, Software & Embedded System Developer`,
      company: `Winciel`,
      description: needFrench
        ? [
            `Modules en PHP, C, VB et Access autour du logiciel de l'entreprise, applications pour certains clients, et un système embarqué pour des chaudières d'immeuble.`,
          ]
        : [
            `PHP, C, VB and Access modules for the company's main software, applications for specific customers, and an embedded system for boilers in apartment buildings.`,
          ],
      skills: ['PHP', 'JavaScript', 'Java', 'C11', 'Python'],
      start: '2013-08',
      end: '2015-10',
    },
    {
      title: `Web Developer, Web Designer`,
      company: `Crédit Agricole`,
      description: needFrench
        ? [
            `Création du site des sociétaires (societaire-reunion.fr) et participation à la vie de ca-reunion.fr. Avec le service marketing, j'ai aussi fait des bannières web et des affiches.`,
          ]
        : [
            `Built the members' website (societaire-reunion.fr) and worked on ca-reunion.fr. I also made web banners and printed posters with the marketing team.`,
          ],
      skills: ['PHP', 'JavaScript', 'WordPress', 'Photoshop', 'InDesign'],
      start: '2012-02',
      end: '2013-03',
    },
  ]
}

function getFeedbacks(locale: string): Feedback[] {
  const needFrench = locale === 'fr'

  return [
    {
      highlight: needFrench
        ? `Excellent développeur iOS et JS, n'hésitez pas à lire son blog qui est une pépite technique.`
        : `Excellent iOS and JS developer, do not hesitate to read his blog which is a technical nugget.`,
      text: needFrench
        ? [
            `"Travailler avec Nathanaël est un immense plaisir : curieux, passionné, garant des bonnes pratiques, il pousse toute une équipe à son meilleur.`,
            `Rapidement au sein d'Econocom, il est devenu indispensable sur tous les sujets transverses comme l'intégration continue, le versionning, les tests automatisés.`,
            `Excellent développeur iOS et JS, n'hésitez pas à lire son blog qui est une pépite technique."`,
          ]
        : [
            `"Working with Nathanaël is an immense pleasure: curious, passionate, guarantor of good practices, he pushes an entire team to its best.`,
            `Quickly within Econocom, he became essential on all cross-functional topics such as continuous integration, versioning, automated testing.`,
            `Excellent iOS and JS developer, do not hesitate to read his blog which is a technical nugget."`,
          ],
      author: `Coline`,
      role: `Lead Developer`,
    },
    {
      highlight: needFrench
        ? `Je recommande complètement Nathanael, il est pour moi, un véritable atout au sein d’une équipe.`
        : `I wholeheartedly recommend Nathanaël; he is, in my opinion, a true asset to any team.`,
      text: needFrench
        ? [
            `"Nathanael, au delà de ses compétences techniques, a la capacité à comprendre les enjeux business du produit et à les intégrer dans sa réflexion pour développer en prenant en compte l’ensemble des besoins clients/ utilisateurs mais aussi les enjeux liés à l’entreprise. Il sait prendre du recul sur son travail et notamment le faire challenger par les utilisateurs afin de l’améliorer en continu.`,
            `Il est force de proposition face à d’éventuelles difficultés et peu apporter un point de vue intéressant sur de nombreux sujets.`,
            `Son implication chez ferpection sur des sujets au delà de ses compétences techniques (financiers, RH, commerciaux) lui ont permis de prendre de la hauteur sur son travail grâce à cette vision plus globale. Ce qui n’a fait qu’augmenter la qualité de ce dernier.`,
            `Nathanael fait preuve de solidarité et d’entraide et il est agréable de travailler avec lui au quotidien.`,
            `Je recommande complètement Nathanael, il est pour moi, un véritable atout au sein d’une équipe."`,
          ]
        : [
            `"Nathanaël, beyond his technical skills, has the ability to understand the business challenges of a product and incorporate them into his thinking. He develops solutions that take into account not only customer/user needs but also the company’s objectives. He knows how to take a step back from his work and seeks feedback from users to continuously improve it.`,
            `He is proactive in addressing potential challenges and brings valuable insights to a variety of topics.`,
            `His involvement at Ferpection in areas beyond his technical expertise (finance, HR, sales) allowed him to gain a broader perspective on his work. This global vision has further enhanced the quality of his contributions.`,
            `Nathanaël demonstrates solidarity and a collaborative spirit, making him a pleasure to work with on a daily basis.`,
            `I wholeheartedly recommend Nathanaël; he is, in my opinion, a true asset to any team."`,
          ],
      author: `Manon`,
      role: `Head of Operation`,
    },
    {
      highlight: needFrench
        ? `La prestation a été effectuée rapidement, la communication a été facile et mes attentes bien prises en compte même pour des changements de dernière minute.`
        : `The service was carried out quickly, communication was easy and my expectations were well taken into account, even for last minute changes.`,
      text: needFrench
        ? [
            `"Nathanaël a effectué le développement de mon site internet, la migration des données et l'installation de serveur sécurisé dans le cloud.`,
            `La prestation a été effectuée rapidement, la communication a été facile et mes attentes bien prises en compte même pour des changements de dernière minute.`,
            `Nathanaël sait s'adapter au client!"`,
          ]
        : [
            `Nathanaël carried out the development of my website, the migration of data and the installation of a secure server in the cloud.`,
            `The service was carried out quickly, communication was easy and my expectations were well taken into account, even for last minute changes.`,
            `Nathanaël knows how to adapt to the customer!"`,
          ],
      author: `Maëva`,
      role: `CEO Travel & Food`,
    },
    {
      highlight: needFrench
        ? `Nathanaël est un développeur passionné avec un très haut niveau d'exigence et des capacités hors norme.`
        : `Nathanaël is a passionate developer with very high standards and exceptional abilities.`,
      text: needFrench
        ? [
            `"Nathanaël est un développeur passionné avec un très haut niveau d'exigence et des
            capacités hors norme. J'ai été ravi de travailler avec lui."`,
          ]
        : [
            `"Nathanaël is a passionate developer with very high standards and exceptional abilities. I was delighted to work with him."`,
          ],
      author: `Antonio`,
      role: `Senior Developer`,
    },
    {
      highlight: needFrench
        ? `Nathanaël est un développeur comme on n'en fait plus : passionné, précis, et d'une grande maturité.`
        : `Nathanaël is a developer like no other: passionate, precise, and very mature.`,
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
      highlight: needFrench
        ? `Pourquoi choisir un développeur qui utilise bêtement une techno quand on peut en choisir un qui la comprend pleinement ?`
        : `Why choose a developer who stupidly uses technology when you can choose one who fully understands it?`,
      text: needFrench
        ? [
            `"Développeur rare, qui regarde et comprend comment fonctionnent les différentes technos et les frameworks. Pourquoi choisir un développeur qui utilise bêtement une techno quand on peut en choisir un qui la comprend pleinement ?"`,
          ]
        : [
            `Rare developer, who watches and understands how different technologies and frameworks work. Why choose a developer who stupidly uses technology when you can choose one who fully understands it?`,
          ],
      author: `Sasha`,
      role: `Frontend Developer`,
    },
    {
      highlight: needFrench
        ? `Il a une vision globale, non seulement de la structure technique, mais aussi du projet et de la stratégie globale.`
        : `He has an overall vision of not only the technical structure, but also of the project and global strategy.`,
      text: needFrench
        ? [
            `"Nathanaël est un excellent collègue. Il réfléchit avant de se lancer dans le code, il contribue à la conception des idées et apporte des solutions techniques.`,
            `Il a une vision globale, non seulement de la structure technique, mais aussi du projet et de la stratégie globale.`,
            `Ce fut un plaisir de travailler avec lui sur des projets de conception UX."`,
          ]
        : [
            `"Nathanaël is a great colleague. He thinks things through before leaping into code, he helps design ideas and brings technical solutions to the table.`,
            `He has an overall vision of not only the technical structure, but also of the project and global strategy.`,
            `It was a pleasure working with him on UX design projects."`,
          ],
      author: `Marie`,
      role: `Senior Product Designer`,
    },
    {
      highlight: needFrench
        ? `Que cela soit sur le plan technique ou organisationnel, Nathanael m’a fait évoluer.`
        : `Whether on a technical or organizational level, Nathanaël made me evolve.`,
      text: needFrench
        ? [
            `"Un honneur d’avoir pu travailler avec lui. Une personne avec qui j’ai énormément appris.`,
            `Que cela soit sur le plan technique ou organisationnel, Nathanael m’a fait évoluer.`,
            `Une personne très professionnelle qui va au bout de ses missions et que j’ai eu plaisir à rencontrer et qui enrichit une équipe. Toujours de bons conseils pour aller de l’avant sur un projet."`,
          ]
        : [
            `"An honor to have been able to work with him. A person with whom I learned a lot.`,
            `Whether on a technical or organizational level, Nathanaël made me evolve.`,
            `A very professional person who goes to the end of his missions and whom I had the pleasure of meeting and who enriches a team. Always good advice to move forward on a project."`,
          ],
      author: `Paul`,
      role: `Backend Developer`,
    },
    {
      highlight: needFrench
        ? `C'est une personne à l'écoute, qui prend le temps de comprendre vos besoins afin de produire les systèmes/fonctionnalités qui y répondent au mieux.`
        : `He is a great listener who takes the time to understand your needs in order to deliver systems and features that best meet them.`,
      text: needFrench
        ? [
            `"J'ai eu le plaisir de travailler avec Nathanaël durant quelques mois au sein de l'entreprise Ferpection.`,
            `C'est une personne à l'écoute, qui prend le temps de comprendre vos besoins afin de produire les systèmes/fonctionnalités qui y répondent au mieux. Il est également demandeur de retours sur son travail dans un souci d'amélioration continue, ce qui est très appréciable.`,
            `Je recommande vivement Nathanël, car c'est une personne de confiance avec qui il est agréable de travailler."`,
          ]
        : [
            `"I had the pleasure of working with Nathanaël for a few months at Ferpection.`,
            `He is a great listener who takes the time to understand your needs in order to deliver systems and features that best meet them. He actively seeks feedback on his work to continuously improve, which is highly appreciated.`,
            `I highly recommend Nathanaël as he is a trustworthy person and a pleasure to work with."`,
          ],
      author: `Clara`,
      role: `UX Research Consultant`,
    },
    {
      highlight: needFrench
        ? `Une collaboration designer-développeur comme on en souhaite !`
        : `A designer-developer collaboration as we wish!`,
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
