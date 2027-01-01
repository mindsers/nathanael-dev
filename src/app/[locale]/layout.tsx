import type { Metadata } from 'next'
import { hasLocale, NextIntlClientProvider } from 'next-intl'
import { getMessages, setRequestLocale } from 'next-intl/server'
import { Instrument_Sans, Playfair_Display } from 'next/font/google'
import { notFound } from 'next/navigation'

import '@/app/globals.css'
import Consent from '@/components/Consent'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import { routing } from '@/i18n/routing'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const instrument = Instrument_Sans({
  subsets: ['latin'],
  variable: '--font-instrument',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Nathanaël Cherrier',
    template: '%s',
  },
  metadataBase: new URL('https://nathanaelcherrier.dev'),
}

// Any other first path segment is a 404, not a home page in the default language.
export const dynamicParams = false

export function generateStaticParams() {
  return routing.locales.map(locale => ({ locale }))
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  if (!hasLocale(routing.locales, locale)) {
    notFound()
  }

  setRequestLocale(locale)

  // Only what client components use: everything passed here is sent to the browser.
  const messages = await getMessages()
  const clientMessages = {
    Header: messages.Header,
    Footer: messages.Footer,
    Consent: messages.Consent,
  }

  return (
    <html lang={locale} className={`${playfair.variable} ${instrument.variable}`}>
      <head>
        <link rel="icon" type="image/png" href="/favicon-96x96.png" sizes="96x96" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <meta name="apple-mobile-web-app-title" content="Nath Dev" />
      </head>
      <body>
        <NextIntlClientProvider messages={clientMessages}>
          <Header />
          {children}
          <Footer />
          <Consent />
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
