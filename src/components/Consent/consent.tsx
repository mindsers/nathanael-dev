'use client'
import { useTranslations } from 'next-intl'
import Script from 'next/script'
import { useEffect, useState } from 'react'

import styles from './consent.module.css'

const GA_ID = 'G-4XN2GMWCWT'
const STORAGE_KEY = 'analytics-consent'
const OPEN_EVENT = 'open-consent'
// Ask again after six months.
const MAX_AGE = 182 * 24 * 3600 * 1000

type Choice = 'granted' | 'denied'

export function openConsent() {
  window.dispatchEvent(new Event(OPEN_EVENT))
}

function readChoice(): Choice | null {
  try {
    const { choice, date } = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}')
    const valid = choice === 'granted' || choice === 'denied'
    return valid && Date.now() - date < MAX_AGE ? choice : null
  } catch {
    return null
  }
}

function saveChoice(choice: Choice) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ choice, date: Date.now() }))
  } catch {
    // Storage is blocked: the choice still applies until the page is reloaded.
  }
}

/** Stops Google Analytics if it is running, and removes the cookies it has set. */
function disableAnalytics() {
  Object.assign(window, { [`ga-disable-${GA_ID}`]: true })

  const names = document.cookie.split('; ').map(cookie => cookie.split('=')[0])
  const host = window.location.hostname.replace(/^www\./, '')
  for (const name of names.filter(name => name === '_ga' || name.startsWith('_ga_'))) {
    document.cookie = `${name}=; Max-Age=0; Path=/`
    document.cookie = `${name}=; Max-Age=0; Path=/; Domain=${host}`
  }
}

export function Consent() {
  const t = useTranslations('Consent')
  const [choice, setChoice] = useState<Choice | null>(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const stored = readChoice()
    if (stored !== 'granted') disableAnalytics()
    setChoice(stored)
    setOpen(stored === null)

    const show = () => setOpen(true)
    window.addEventListener(OPEN_EVENT, show)
    return () => window.removeEventListener(OPEN_EVENT, show)
  }, [])

  function choose(next: Choice) {
    if (next === 'denied') disableAnalytics()
    else Object.assign(window, { [`ga-disable-${GA_ID}`]: false })
    saveChoice(next)
    setChoice(next)
    setOpen(false)
  }

  return (
    <>
      {choice === 'granted' && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />
          <Script id="google-analytics">
            {`window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_ID}');`}
          </Script>
        </>
      )}
      {open && (
        <section className={styles.banner} aria-label={t('title')}>
          <p>{t('text')}</p>
          <div className={styles.buttons}>
            <button type="button" onClick={() => choose('denied')}>
              {t('deny')}
            </button>
            <button type="button" onClick={() => choose('granted')}>
              {t('accept')}
            </button>
          </div>
        </section>
      )}
    </>
  )
}
