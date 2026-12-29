import { useState } from 'react'
import About from './pages/About'
import Contact from './pages/Contact'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import Services from './pages/Services'
import Specifications from './pages/Specifications'
import { QuoteModal } from './quotes'
import { Footer, Header, NavigateContext } from './ui'
import { useRoute } from './useRoute'

export default function App({ initialRoute }) {
  const [route, navigate] = useRoute(initialRoute)
  const [quoteOpen, setQuoteOpen] = useState(false)
  const openQuote = () => setQuoteOpen(true)
  const pages = {
    '/': <Home onQuote={openQuote} />,
    '/about': <About onQuote={openQuote} />,
    '/services': <Services onQuote={openQuote} />,
    '/specifications': <Specifications />,
    '/contact': <Contact />,
    404: <NotFound />,
  }
  return (
    <NavigateContext.Provider value={navigate}>
      <div className="app">
        <a className="skip-link" href="#main">Skip to content</a>
        <Header route={route} onQuote={openQuote} />
        <main key={route} id="main" tabIndex={-1}>{pages[route]}</main>
        <Footer onQuote={openQuote} />
        {quoteOpen && <QuoteModal onClose={() => setQuoteOpen(false)} />}
      </div>
    </NavigateContext.Provider>
  )
}
