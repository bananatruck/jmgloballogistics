import { useState } from 'react'
import About from './pages/About'
import Contact from './pages/Contact'
import Home from './pages/Home'
import Services from './pages/Services'
import Specifications from './pages/Specifications'
import { QuoteModal } from './quotes'
import { Footer, Header } from './ui'
import { useRoute } from './useRoute'

export default function App() {
  const [route, navigate, transitioning] = useRoute()
  const [quoteOpen, setQuoteOpen] = useState(false)
  const openQuote = () => setQuoteOpen(true)
  const pages = {
    '/': <Home navigate={navigate} onQuote={openQuote} />,
    '/about': <About onQuote={openQuote} />,
    '/services': <Services onQuote={openQuote} />,
    '/specifications': <Specifications navigate={navigate} />,
    '/contact': <Contact />,
  }
  return (
    <div className={`app ${transitioning ? 'is-transitioning' : ''}`}>
      <Header route={route} navigate={navigate} onQuote={openQuote} />
      <main key={route} className="page-enter">{pages[route]}</main>
      <Footer navigate={navigate} onQuote={openQuote} />
      <QuoteModal open={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </div>
  )
}
