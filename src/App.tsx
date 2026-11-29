import { useEffect } from 'react'
import { copyByLocale } from './app/locales'
import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import type { Locale } from './content/types'
import { Home } from './sections/Home'
import { About, Contact, Credentials, Experience, Skills } from './sections/Profile'
import { Projects } from './sections/Projects'

export default function App({ locale }: { locale: Locale }) {
  const copy = copyByLocale[locale]

  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1))
    target?.scrollIntoView({ behavior: 'instant' })
  }, [])


  return (
    <>
      <Header copy={copy} locale={locale} />
      <main id="main" className="shell" tabIndex={-1}>
        <Home copy={copy} locale={locale} />
        <About copy={copy} />
        <Experience copy={copy} locale={locale} />
        <Projects copy={copy} />
        <Skills copy={copy} />
        <Credentials copy={copy} locale={locale} />
        <Contact copy={copy} locale={locale} />
      </main>
      <Footer copy={copy} />
    </>
  )
}
