import { useEffect, useRef, useState } from 'react'
import { ArrowRight, CalendarCheck, FileText, Menu, Ship, Truck, X } from 'lucide-react'
import { processSteps, services } from './data'
import { paths } from './paths'

export function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const fallback = window.setTimeout(() => setVisible(true), 700)
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true)
        window.clearTimeout(fallback)
        observer.disconnect()
      }
    }, { threshold: 0.12 })
    if (ref.current) observer.observe(ref.current)
    return () => {
      window.clearTimeout(fallback)
      observer.disconnect()
    }
  }, [])
  return (
    <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} ${className}`} style={{ '--delay': `${delay}ms` }}>
      {children}
    </div>
  )
}

export function Logo({ light = false }) {
  return (
    <div className={`logo ${light ? 'logo-light' : ''}`}>
      <img className="logo-img" src="/assets/jmgl-logo.png" alt="JM Global Logistics" />
      <span className="logo-word"><b>JM Global</b><small>Logistics Pvt. Ltd.</small></span>
    </div>
  )
}

export function Header({ route, navigate, onQuote }) {
  const [menu, setMenu] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  const go = (path) => {
    navigate(path)
    setMenu(false)
  }
  return (
    <>
      <header className={`site-header ${route === '/' && !scrolled ? 'over-hero' : ''} ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="nav-wrap">
          <button className="logo-button" onClick={() => go('/')} aria-label="JM Global Logistics home">
            <Logo light={route === '/' && !scrolled} />
          </button>
          <nav className={`main-nav ${menu ? 'open' : ''}`} aria-label="Main navigation">
            {Object.entries(paths).map(([path, label]) => (
              <button className={route === path ? 'active' : ''} onClick={() => go(path)} key={path}>{label}</button>
            ))}
            <button className="mobile-quote" onClick={() => { onQuote(); setMenu(false) }}>Request a Quote</button>
          </nav>
          <div className="nav-actions">
            <button className="nav-quote" onClick={onQuote}>Request a Quote <ArrowRight size={15} /></button>
            <button className="menu-button" onClick={() => setMenu(!menu)} aria-label="Toggle navigation">
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      {menu && <div className="mobile-nav-backdrop" onClick={() => setMenu(false)} />}
    </>
  )
}

export function Eyebrow({ children, light = false }) {
  return <div className={`eyebrow ${light ? 'light' : ''}`}><span />{children}</div>
}

export function SectionTitle({ eyebrow, title, copy, center = false }) {
  return (
    <div className={`section-title ${center ? 'center' : ''}`}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  )
}

export function Button({ children, variant = 'dark', onClick, type = 'button', disabled }) {
  return <button type={type} className={`btn btn-${variant}`} onClick={onClick} disabled={disabled}>{children}</button>
}

export function PageHero({ eyebrow, title, copy, children, className = '', image }) {
  return (
    <section className={`page-hero ${className}`} style={image ? { '--page-image': `url(${image})` } : undefined}>
      <div className="page-hero-lines" />
      {image && <div className="page-hero-image" />}
      <img className="page-brand-watermark" src="/assets/jmgl-logo.png" alt="" />
      <div className="section page-hero-inner">
        <Reveal>
          <Eyebrow light>{eyebrow}</Eyebrow>
          <h1>{title}</h1>
          <p>{copy}</p>
        </Reveal>
        {children}
      </div>
    </section>
  )
}

export function Process() {
  const stepIcons = [FileText, CalendarCheck, Ship, Truck]
  return (
    <section className="process-section">
      <div className="process-watermark"><img src="/assets/jmgl-logo.png" alt="" /></div>
      <div className="section process-inner">
        <Reveal><SectionTitle eyebrow="How it works" title="From quote to delivered." copy="A clear, coordinated process. No handoffs into the unknown." /></Reveal>
        <div className="process-line">
          {processSteps.map(([number, title, copy], i) => {
            const StepIcon = stepIcons[i]
            return (
              <Reveal className="process-step" delay={i * 120} key={number}>
                <div className="step-number">
                  <span className="step-icon"><StepIcon size={20} /></span>
                  <span className="step-num">{number}</span>
                  <i />
                  <i className="step-ring-2" />
                </div>
                <div className="step-body">
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function CtaBand({ onQuote }) {
  return (
    <section className="cta-band">
      <div className="cta-orbit orbit-one" /><div className="cta-orbit orbit-two" />
      <img className="cta-logo-mark" src="/assets/jmgl-logo.png" alt="" />
      <div className="section cta-content">
        <Eyebrow light>Ready when you are</Eyebrow>
        <h2>Let’s move your business forward.</h2>
        <p>Tell us where your cargo needs to go. Our logistics experts will build the right route.</p>
        <Button variant="light" onClick={onQuote}>Request a quote <ArrowRight size={17} /></Button>
      </div>
    </section>
  )
}

export function Footer({ navigate, onQuote }) {
  return (
    <footer>
      <img className="footer-logo-watermark" src="/assets/jmgl-logo.png" alt="" />
      <div className="section footer-top">
        <div className="footer-brand"><Logo light /><p>Global logistics, personally delivered.</p><button onClick={onQuote}>Start a shipment <ArrowRight size={15} /></button></div>
        <div className="footer-links"><h4>Navigate</h4>{Object.entries(paths).map(([path, label]) => <button key={path} onClick={() => navigate(path)}>{label}</button>)}</div>
        <div className="footer-links"><h4>Services</h4>{services.slice(0, 4).map((service) => <button key={service.title} onClick={() => navigate('/services')}>{service.title}</button>)}</div>
        <div className="footer-contact"><h4>Get in touch</h4><a href="mailto:info@jmgl.co.in">info@jmgl.co.in</a><a href="tel:+919896318688">+91 9896318688</a><span>India</span></div>
      </div>
      <div className="section footer-bottom">
        <span>© 2026 JM Global Logistics Pvt. Ltd. All rights reserved.</span>
        <span className="footer-credit">Website made by <a href="https://bananatruck.site" target="_blank" rel="noopener noreferrer">Keshav Jindal</a></span>
        <span>Built to move business forward.</span>
      </div>
    </footer>
  )
}
