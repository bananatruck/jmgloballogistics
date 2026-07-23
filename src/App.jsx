import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowRight, Box, Check, ChevronDown, ChevronRight, Clock3, Globe2,
  Mail, MapPin, Menu, MoveRight, Phone, Play, Search,
  ShieldCheck, Sparkles, X, FileText, CalendarCheck, Ship, Truck,
} from 'lucide-react'
import { containers, filters, processSteps, services, trustStats } from './data'

const paths = {
  '/': 'Home',
  '/about': 'About Us',
  '/services': 'Services',
  '/specifications': 'Specifications',
  '/contact': 'Contact',
}

const CONTACT_EMAIL = 'ashwani.jindal@jmgl.co.in'
const WEB3FORMS_ACCESS_KEY = '68ac901a-a313-4ebd-ba13-9967d166616e'

async function sendInquiry(subject, payload) {
  try {
    const dataToSend = {
      access_key: WEB3FORMS_ACCESS_KEY,
      subject: subject,
      from_name: payload.name || payload.email || payload.from || 'JMGL Website Inquiry',
      replyto: payload.email || '',
      email: payload.email || '',
      ...payload,
    }

    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify(dataToSend),
    })
    const data = await response.json()
    return Boolean(data.success)
  } catch (err) {
    console.error('Web3Forms error:', err)
    return false
  }
}

function composeEmail(subject, lines) {
  const body = lines.filter(Boolean).join('\n')
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

function useRoute() {
  const cleanPath = () => {
    const path = window.location.pathname.replace(/\/+$/, '') || '/'
    return paths[path] ? path : '/'
  }
  const [route, setRoute] = useState(cleanPath)
  const [transitioning, setTransitioning] = useState(false)
  useEffect(() => {
    const update = () => setRoute(cleanPath())
    window.addEventListener('popstate', update)
    return () => window.removeEventListener('popstate', update)
  }, [])
  const navigate = (path) => {
    if (path === route) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    const commit = () => {
      window.history.pushState({}, '', path)
      setRoute(path)
      window.scrollTo({ top: 0 })
    }
    if (document.startViewTransition) {
      setTransitioning(true)
      const transition = document.startViewTransition(commit)
      transition.finished.finally(() => setTransitioning(false))
    } else {
      setTransitioning(true)
      commit()
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setTransitioning(false))
      })
    }
  }
  return [route, navigate, transitioning]
}

function Reveal({ children, className = '', delay = 0 }) {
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

function Logo({ light = false }) {
  return (
    <div className={`logo ${light ? 'logo-light' : ''}`}>
      <img className="logo-img" src="/assets/jmgl-logo.png" alt="JM Global Logistics" />
      <span className="logo-word"><b>JM Global</b><small>Logistics Pvt. Ltd.</small></span>
    </div>
  )
}

function Header({ route, navigate, onQuote }) {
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

function Eyebrow({ children, light = false }) {
  return <div className={`eyebrow ${light ? 'light' : ''}`}><span />{children}</div>
}

function SectionTitle({ eyebrow, title, copy, center = false }) {
  return (
    <div className={`section-title ${center ? 'center' : ''}`}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  )
}

function Button({ children, variant = 'dark', onClick, type = 'button' }) {
  return <button type={type} className={`btn btn-${variant}`} onClick={onClick}>{children}</button>
}

function QuotePanel({ onQuote }) {
  const [form, setForm] = useState({ from: '', to: '', service: 'Ocean Freight', email: '' })
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  const submit = async (e) => {
    if (e) e.preventDefault()
    if (!form.from.trim() || !form.to.trim() || !form.email.trim()) {
      setError('Please fill out origin, destination, and email.')
      return
    }
    setError('')
    setLoading(true)
    const success = await sendInquiry(`Quick Quote: ${form.from} → ${form.to}`, {
      origin: form.from,
      destination: form.to,
      service: form.service,
      email: form.email,
    })
    setLoading(false)
    if (success) {
      setSent(true)
      setTimeout(() => setSent(false), 5000)
    } else {
      setError('Failed to send inquiry. Please try again.')
    }
  }

  return (
    <div className="quote-panel">
      <div className="quote-panel-label"><Mail size={18} /><span>Get a quick quote</span></div>
      <form onSubmit={submit} className="quote-panel-fields">
        <div className="quote-field">
          <label>From</label>
          <input required maxLength={100} value={form.from} onChange={(e) => setForm({ ...form, from: e.target.value })} placeholder="Origin city or port" />
        </div>
        <div className="quote-field">
          <label>To</label>
          <input required maxLength={100} value={form.to} onChange={(e) => setForm({ ...form, to: e.target.value })} placeholder="Destination city or port" />
        </div>
        <div className="quote-field quote-field-service">
          <label>Mode</label>
          <select value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })}>
            <option>Ocean Freight</option>
            <option>Air Freight</option>
            <option>Ground Transportation</option>
          </select>
        </div>
        <div className="quote-field">
          <label>Work Email</label>
          <input required type="email" maxLength={100} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@company.com" />
        </div>
        <button type="submit" className="quote-panel-btn" disabled={loading}>
          {loading ? <span className="spinner" /> : sent ? <><Check size={15} /> Sent</> : <><ArrowRight size={15} /> Get Quote</>}
        </button>
      </form>
      {error && <div className="quote-panel-error">{error}</div>}
      <button type="button" className="quote-panel-expand" onClick={onQuote}>Need a detailed quote? <ChevronRight size={14} /></button>
    </div>
  )
}

function Home({ navigate, onQuote }) {
  const previewImages = ['/assets/port-operations.webp', '/assets/air-freight.webp', '/assets/highway-truck.webp']
  const videoRef = useRef(null)
  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const handleError = () => {
      video.style.display = 'none'
    }
    video.addEventListener('error', handleError)
    const source = video.querySelector('source')
    if (source) source.addEventListener('error', handleError)
    return () => {
      video.removeEventListener('error', handleError)
      if (source) source.removeEventListener('error', handleError)
    }
  }, [])
  return (
    <div className="home-immersive">
      <div className="home-media" aria-hidden="true">
        <video ref={videoRef} autoPlay muted loop playsInline poster="/assets/jmgl-ocean-loop.gif">
          <source src="/assets/jmgl-ocean-loop.mp4" type="video/mp4" />
        </video>
      </div>
      <section className="hero">
        <div className="hero-grid" />
        <div className="hero-glow" />
        <div className="hero-shimmer" />
        <div className="hero-route route-a" />
        <div className="hero-route route-b" />
        <div className="hero-content">
          <div className="hero-copy">
            <Eyebrow light>Global logistics, precisely delivered</Eyebrow>
            <h1>Move without<br /><em>boundaries.</em></h1>
            <p>Intelligent freight solutions across ocean, air and ground—built around your business, delivered without compromise.</p>
            <div className="hero-actions">
              <Button variant="light" onClick={() => navigate('/services')}>Explore services <ArrowRight size={17} /></Button>
            </div>
          </div>
          <div className="hero-status">
            <span className="status-pulse" />
            <div><small>NETWORK STATUS</small><strong>150+ routes active</strong></div>
          </div>
        </div>
        <div className="hero-index">01 — 05</div>
        <QuotePanel onQuote={onQuote} />
      </section>

      <section className="trust-strip home-trust-strip" aria-label="Trusted by companies worldwide">
        <div className="trust-marquee">
          <div className="trust-marquee-track">
            {Array.from({ length: 4 }).map((_, i) => (
              <span key={i} className="marquee-group">
                <b>Trusted by companies worldwide</b>
                <i className="marquee-dot">•</i>
                <span>Global Logistics, Precisely Delivered</span>
                <i className="marquee-dot">•</i>
                <span>150+ Active Routes</span>
                <i className="marquee-dot">•</i>
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="section why-section">
        <Reveal>
          <div className="home-section-heading">
            <SectionTitle eyebrow="Why JM Global" title={<>A living network,<br />built around your cargo.</>} copy="One connected team, complete visibility, and reliable execution from origin to final mile." />
            <div className="network-pulse-card">
              <img src="/assets/jmgl-logo.png" alt="" />
              <span className="network-scan" />
              <div><b>Global control tower</b><small>All systems operational</small></div>
            </div>
          </div>
        </Reveal>
        <div className="feature-grid">
          {[
            [Globe2, 'Global reach', 'A trusted worldwide network across 150+ countries and every major trade lane.', '150+ countries'],
            [Search, 'Real-time visibility', 'Live updates and complete shipment visibility at every milestone.', '24/7 tracking'],
            [ShieldCheck, 'Cargo protected', 'Expert handling and end-to-end coverage for total peace of mind.', '98% on-time'],
            [Clock3, 'Always available', 'A responsive operations team whenever and wherever you need us.', '24/7 support'],
          ].map(([Icon, title, text, stat], i) => (
              <Reveal className={`feature-card feature-card-${i + 1}`} delay={i * 80} key={title}>
                <div className="feature-top"><Icon size={25} /><span>0{i + 1}</span></div>
                <h3>{title}</h3><p>{text}</p><small>{stat}</small>
                <span className="feature-signal"><i /><i /><i /></span>
              </Reveal>
          ))}
        </div>
      </section>

      <section className="section services-preview">
        <Reveal>
          <div className="title-row">
            <SectionTitle eyebrow="Our expertise" title="Every mode. One partner." copy="Integrated logistics solutions designed around the exact needs of your cargo." />
            <Button variant="outline" onClick={() => navigate('/services')}>View all services <ArrowRight size={16} /></Button>
          </div>
        </Reveal>
        <div className="service-preview-grid">
          {services.slice(0, 3).map((service, i) => {
            const Icon = service.icon
            return (
              <Reveal className="service-preview-card" delay={i * 90} key={service.title}>
                <div className={`service-art art-${i + 1}`}>
                  <img src={previewImages[i]} alt="" />
                  <span className="service-art-wash" />
                  <Icon size={46} />
                  <b>0{i + 1}</b>
                </div>
                <div className="service-card-body">
                  <small>{service.code}</small>
                  <h3>{service.title}</h3>
                  <p>{service.summary}</p>
                  <button onClick={() => navigate('/services')}>Discover more <ArrowRight size={15} /></button>
                </div>
              </Reveal>
            )
          })}
        </div>
      </section>

      <Process />
      <CtaBand onQuote={onQuote} />
    </div>
  )
}

function Process() {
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

function CtaBand({ onQuote }) {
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

function PageHero({ eyebrow, title, copy, children, className = '', image }) {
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

function About({ onQuote }) {
  return (
    <>
      <PageHero className="about-page-hero" image="/assets/port-operations.webp" eyebrow="Who we are" title={<>Global reach.<br /><em>Human commitment.</em></>} copy="JM Global Logistics Pvt. Ltd. is an India-based logistics partner connecting businesses, markets and people through smart, reliable supply chains.">
        <div className="page-hero-badge"><Sparkles size={19} /> 14+ years moving what matters</div>
      </PageHero>
      <section className="section about-story about-story-v2">
        <Reveal className="about-mosaic">
          <div className="mosaic-main"><img src="/assets/highway-truck.webp" alt="Freight truck traveling through the mountains" /></div>
          <div className="mosaic-small"><img src="/assets/air-freight.webp" alt="International air freight aircraft" /></div>
          <div className="mosaic-badge"><strong>14+</strong><span>years of<br />dependable delivery</span></div>
        </Reveal>
        <Reveal className="about-copy">
          <SectionTitle eyebrow="Our story" title="Built close to the cargo. Focused on the customer." />
          <p>We were built around a simple belief: logistics should create momentum, not friction. Today, our network spans the world, but our approach remains direct, responsive and personal.</p>
          <p>From a single urgent shipment to a complex international supply chain, one experienced team stays accountable from first conversation to final delivery.</p>
          <Button onClick={onQuote}>Work with us <ArrowRight size={16} /></Button>
        </Reveal>
      </section>
      <section className="about-network-band">
        <div className="section about-network-grid">
          <Reveal className="about-network-copy">
            <Eyebrow light>Connected by design</Eyebrow>
            <h2>One team across<br />every mode.</h2>
            <p>Ocean, air, road and customs expertise work as one connected operation—so your cargo never falls between handoffs.</p>
          </Reveal>
          <Reveal className="about-network-image" delay={100}>
            <img src="/assets/container-yard.webp" alt="Global container network" />
            {['Origin', 'In transit', 'Customs', 'Delivered'].map((label, i) => <span className={`network-node node-${i + 1}`} key={label}><i />{label}</span>)}
          </Reveal>
        </div>
      </section>
      <section className="values-section">
        <div className="section">
          <Reveal><SectionTitle eyebrow="What guides us" title="Built on trust. Driven by care." center /></Reveal>
          <div className="values-grid">
            {[
              ['01', 'Clarity', 'Straight answers, visible progress and no avoidable surprises.'],
              ['02', 'Ownership', 'One accountable team sees every shipment all the way through.'],
              ['03', 'Ingenuity', 'We find the smarter route when the obvious one is not enough.'],
              ['04', 'Care', 'Every shipment represents a promise to someone. We treat it that way.'],
            ].map((value, i) => (
              <Reveal className="value-card" delay={i * 80} key={value[0]}>
                <span>{value[0]}</span><div className="value-orb" /><h3>{value[1]}</h3><p>{value[2]}</p><i className="value-line" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section stat-section">
        {trustStats.map(([number, label], i) => <Reveal delay={i * 80} className="big-stat" key={label}><strong>{number}</strong><span>{label}</span></Reveal>)}
      </section>
      <CtaBand onQuote={onQuote} />
    </>
  )
}

function Services({ onQuote }) {
  const serviceImages = [
    '/assets/port-operations.webp', '/assets/air-freight.webp', '/assets/highway-truck.webp',
    '/assets/container-yard.webp', '/assets/road-freight-illustration.webp', '/assets/port-operations.webp',
  ]
  return (
    <>
      <PageHero className="services-page-hero" image="/assets/port-operations.webp" eyebrow="What we do" title={<>Six capabilities.<br /><em>One accountable team.</em></>} copy="End-to-end logistics services built around your priorities—speed, security, visibility and value.">
        <div className="service-hero-ticker"><span>SEA</span><i /><span>AIR</span><i /><span>ROAD</span><i /><span>CUSTOMS</span></div>
      </PageHero>
      <section className="section all-services">
        <Reveal>
          <div className="services-heading-row">
            <SectionTitle eyebrow="Core capabilities" title="The right expertise, exactly when you need it." copy="A single expert team connects every mode and milestone." />
            <div className="service-mini-stat"><strong>24/7</strong><span>operations<br />control</span></div>
          </div>
        </Reveal>
        <div className="all-services-grid">
          {services.map((service, i) => {
            const Icon = service.icon
            return (
              <Reveal className={`full-service-card service-tone-${i + 1}`} delay={(i % 2) * 80} key={service.title}>
                <div className="full-service-media">
                  <img src={serviceImages[i]} alt={`${service.title} logistics`} />
                  <span />
                  <small>{service.code}</small>
                  <div><Icon size={28} /></div>
                </div>
                <div className="full-service-content">
                  <h3>{service.title}</h3>
                  <p>{service.summary}</p>
                  <ul>{service.features.map((feature) => <li key={feature}><Check size={14} />{feature}</li>)}</ul>
                  <button onClick={onQuote}>Plan a shipment <ArrowRight size={15} /></button>
                </div>
              </Reveal>
            )
          })}
        </div>
      </section>
      <Process />
      <CtaBand onQuote={onQuote} />
    </>
  )
}

const typeColors = {
  dry: '#214d72', refrigerated: '#7c9cab', 'high cube': '#c7953b', 'flat rack': '#735f4e',
  platform: '#526e79', 'open top': '#4c765e', tank: '#866a7e',
}

function ContainerIllustration({ type }) {
  const color = typeColors[type] || '#214d72'
  if (type === 'tank') return <div className="container-illustration tank" style={{ '--container': color }}><div /><span /><i /></div>
  if (type === 'platform') return <div className="container-illustration platform" style={{ '--container': color }}><div /></div>
  if (type === 'flat rack') return <div className="container-illustration rack" style={{ '--container': color }}><div /><span /><i /></div>
  return <div className={`container-illustration ${type === 'refrigerated' ? 'reefer' : ''} ${type === 'open top' ? 'open' : ''}`} style={{ '--container': color }}><div /><span /><i /></div>
}

function imperialToMetric(value, kind = 'length') {
  if (value === '-') return '-'
  if (kind === 'weight') {
    const pounds = Number(value.replace(/[^\d.]/g, ''))
    return `${Math.round(pounds * 0.453592).toLocaleString()} kg`
  }
  if (kind === 'volume') {
    const feet = Number(value.replace(/[^\d.]/g, ''))
    return `${(feet * 0.0283168).toFixed(1)} m³`
  }
  const match = value.match(/(\d+)'(?:\s*(\d+))?"/)
  if (!match) return value
  const meters = (Number(match[1]) * 12 + Number(match[2] || 0)) * 0.0254
  return `${meters.toFixed(2)} m`
}

function SpecRow({ label, value, unit, kind }) {
  const convert = (item) => unit === 'metric' ? imperialToMetric(item, kind) : item
  return (
    <div className="spec-row">
      <span>{label}</span>
      {Array.isArray(value) ? <b><small>IN {convert(value[0])}</small><small>OUT {convert(value[1])}</small></b> : <b>{convert(value)}</b>}
    </div>
  )
}

function SpecCard({ container, unit, expanded, onToggle }) {
  const accent = typeColors[container.type] || '#214d72'
  return (
    <article className={`spec-card ${expanded ? 'expanded' : ''}`} style={{ '--accent': accent }}>
      <div className="spec-visual">
        <div className="spec-type">{container.type}</div>
        <ContainerIllustration type={container.type} />
        <span className="spec-card-number">{container.name.startsWith('20') ? '20' : '40'}<small>FT</small></span>
      </div>
      <div className="spec-main">
        <h3>{container.name}</h3>
        <p>{container.description}</p>
        <div className="quick-specs">
          <div><span>Outside length</span><b>{unit === 'metric' ? imperialToMetric(container.length[1]) : container.length[1]}</b></div>
          <div><span>Tare weight</span><b>{unit === 'metric' ? imperialToMetric(container.tare, 'weight') : container.tare}</b></div>
          <div><span>Max cargo</span><b>{unit === 'metric' ? imperialToMetric(container.maxCargo, 'weight') : container.maxCargo}</b></div>
        </div>
        <button className="details-toggle" onClick={onToggle}>{expanded ? 'Hide details' : 'View full details'} <ChevronDown size={17} /></button>
      </div>
      <div className="spec-details">
        <SpecRow label="Length" value={container.length} unit={unit} />
        <SpecRow label="Height" value={container.height} unit={unit} />
        <SpecRow label="Width" value={container.width} unit={unit} />
        <SpecRow label="Door height" value={container.doorHeight} unit={unit} />
        <SpecRow label="Door width" value={container.doorWidth} unit={unit} />
        <SpecRow label="Tare" value={container.tare} unit={unit} kind="weight" />
        <SpecRow label="Volume" value={container.volume} unit={unit} kind="volume" />
        <SpecRow label="Max cargo" value={container.maxCargo} unit={unit} kind="weight" />
      </div>
    </article>
  )
}

function Specifications({ onQuote, navigate }) {
  const [filter, setFilter] = useState('all')
  const [unit, setUnit] = useState('imperial')
  const [expanded, setExpanded] = useState(null)
  const visible = useMemo(() => filter === 'all' ? containers : containers.filter((item) => item.type === filter), [filter])
  return (
    <>
      <PageHero className="spec-page-hero" image="/assets/container-yard.webp" eyebrow="Container guide" title={<>The right fit,<br /><em>down to the inch.</em></>} copy="Precise dimensions, weights and capacities for every container type—in both imperial and metric units.">
        <div className="page-hero-badge"><Box size={19} /> {containers.length} container configurations</div>
      </PageHero>
      <section className="section specifications">
        <img className="spec-logo-mark" src="/assets/jmgl-logo.png" alt="" />
        <div className="spec-toolbar">
          <div className="filter-scroll">
            {filters.map((item) => <button key={item} className={filter === item ? 'active' : ''} onClick={() => { setFilter(item); setExpanded(null) }}>{item === 'all' ? 'All containers' : item}</button>)}
          </div>
          <div className="unit-toggle">
            <button className={unit === 'imperial' ? 'active' : ''} onClick={() => setUnit('imperial')}>Imperial</button>
            <button className={unit === 'metric' ? 'active' : ''} onClick={() => setUnit('metric')}>Metric</button>
          </div>
        </div>
        <div className="results-count"><span>{visible.length} configurations</span><span>Displaying {unit} units</span></div>
        <div className="spec-list">
          {visible.map((container, i) => <SpecCard container={container} unit={unit} expanded={expanded === container.name} onToggle={() => setExpanded(expanded === container.name ? null : container.name)} key={container.name} index={i} />)}
        </div>
        <div className="custom-container">
          <div><Eyebrow>Need a custom solution?</Eyebrow><h3>Not sure which container fits?</h3><p>Our specialists will match your cargo to the safest, most efficient configuration.</p></div>
          <Button onClick={() => navigate('/contact')}>Talk to an expert <ArrowRight size={16} /></Button>
        </div>
      </section>
    </>
  )
}

function Globe() {
  return (
    <div className="globe-wrap" aria-hidden="true">
      <div className="globe">
        <div className="globe-grid" />
        <div className="continent c1" /><div className="continent c2" /><div className="continent c3" /><div className="continent c4" />
        <span className="location-dot d1" /><span className="location-dot d2" /><span className="location-dot d3" /><span className="location-dot d4" /><span className="location-dot d5" />
        <div className="orbit orbit-a" /><div className="orbit orbit-b" />
      </div>
      <span className="city city-1">New York</span><span className="city city-2">Rotterdam</span><span className="city city-3">Dubai</span><span className="city city-4">Singapore</span><span className="city city-5">Mumbai</span>
    </div>
  )
}

function Contact() {
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', company: '', service: 'Ocean Freight', message: '' })
  const submit = async (e) => {
    e.preventDefault()
    setLoading(true)
    await sendInquiry(`Website enquiry — JM Global Logistics (${form.name})`, {
      name: form.name,
      email: form.email,
      company: form.company || 'Not provided',
      service: form.service,
      message: form.message,
    })
    setLoading(false)
    setSent(true)
  }
  const field = (key) => ({ value: form[key], onChange: (e) => setForm({ ...form, [key]: e.target.value }) })
  return (
    <>
      <section className="contact-hero contact-hero-v2">
        <div className="contact-photo" />
        <div className="section contact-hero-inner">
          <Reveal className="contact-intro contact-intro-v2">
            <Eyebrow light>Contact us</Eyebrow>
            <h1>Let’s move<br /><em>what matters.</em></h1>
            <p>Real people, clear answers, and logistics expertise ready when you are. Tell us where your cargo needs to go.</p>
            <div className="contact-items">
              <a href="tel:+919896318688"><Phone size={19} /><div><small>Phone</small><b>+91 9896318688</b><span>Mon–Fri 9AM–6PM IST</span></div></a>
              <a href="mailto:ashwani.jindal@jmgl.co.in"><Mail size={19} /><div><small>Email</small><b>ashwani.jindal@jmgl.co.in</b><span>We’ll respond within 24 hours</span></div></a>
              <div><MapPin size={19} /><div><small>Office</small><b>India</b><span>Main Operations Center</span></div></div>
              <div><Clock3 size={19} /><div><small>Business hours</small><b>Mon–Fri: 9:00 AM – 6:00 PM</b><span>Emergency support 24/7</span></div></div>
            </div>
          </Reveal>
          <Reveal className="contact-brand-panel" delay={100}>
            <img src="/assets/jmgl-logo.png" alt="JM Global Logistics" />
            <div><span className="status-pulse" /><b>Operations online</b><small>Emergency support available 24/7</small></div>
          </Reveal>
        </div>
      </section>
      <section className="section contact-form-section contact-form-v2">
        <Reveal className="contact-form-copy">
          <SectionTitle eyebrow="Start a conversation" title="Tell us what you need to move." copy="Share a few details and a logistics specialist will reach out within one business day." />
          <div className="response-note"><span><Check size={16} /></span><p><b>Fast response</b><br />Most enquiries answered within 4 business hours.</p></div>
        </Reveal>
        <Reveal className="contact-form-card" delay={100}>
          {sent ? (
            <div className="form-success">
              <span><Check size={30} /></span><h3>Enquiry Received!</h3><p>Thank you, {form.name}. Your message has been sent directly to <b>ashwani.jindal@jmgl.co.in</b>. Our team will get back to you at {form.email} within 4 business hours.</p><button onClick={() => { setSent(false); setForm({ name: '', email: '', company: '', service: 'Ocean Freight', message: '' }) }}>Write another message</button>
            </div>
          ) : (
            <form onSubmit={submit}>
              <div className="field-row">
                <label>Full name<input required maxLength={100} placeholder="Your name" {...field('name')} /></label>
                <label>Work email<input required type="email" maxLength={100} placeholder="you@company.com" {...field('email')} /></label>
              </div>
              <div className="field-row">
                <label>Company<input maxLength={100} placeholder="Company name" {...field('company')} /></label>
                <label>Service<select {...field('service')}>{services.map((service) => <option key={service.title}>{service.title}</option>)}</select></label>
              </div>
              <label>How can we help?<textarea required rows="5" maxLength={2000} placeholder="Origin, destination, cargo type, timing…" {...field('message')} /></label>
              <Button type="submit" disabled={loading}>{loading ? <span className="spinner" /> : <>Send enquiry <ArrowRight size={16} /></>}</Button>
            </form>
          )}
        </Reveal>
      </section>
    </>
  )
}

function QuoteModal({ open, onClose }) {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    if (!open) setTimeout(() => setSubmitted(false), 300)
    return () => { document.body.style.overflow = '' }
  }, [open])
  if (!open) return null
  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="quote-modal">
        <button className="modal-close" onClick={onClose}><X size={20} /></button>
        {submitted ? (
          <div className="quote-success">
            <span><Check size={28} /></span>
            <Eyebrow>Inquiry Received</Eyebrow>
            <h2>Your quote request is sent!</h2>
            <p>Our logistics specialists have received your request and will email a detailed proposal directly to your inbox within one business day.</p>
            <Button onClick={onClose}>Done</Button>
          </div>
        ) : (
          <>
            <Eyebrow>Request a quote</Eyebrow>
            <h2>Where can we take you?</h2>
            <p>Share the essentials. We’ll build the route.</p>
            <form onSubmit={async (e) => {
              e.preventDefault()
              const details = Object.fromEntries(new FormData(e.currentTarget))
              setLoading(true)
              await sendInquiry(`Quote Request: ${details.from} → ${details.to}`, details)
              setLoading(false)
              setSubmitted(true)
            }}>
              <div className="field-row"><label>From<input name="from" required maxLength={100} placeholder="City or port" /></label><label>To<input name="to" required maxLength={100} placeholder="City or port" /></label></div>
              <label>Service<select name="service">{services.slice(0, 3).map((service) => <option key={service.title}>{service.title}</option>)}</select></label>
              <div className="field-row"><label>Your name<input name="name" required maxLength={100} placeholder="Full name" /></label><label>Work email<input name="email" required type="email" maxLength={100} placeholder="you@company.com" /></label></div>
              <Button type="submit" disabled={loading}>{loading ? <span className="spinner" /> : <>Get my quote <ArrowRight size={16} /></>}</Button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}

function Footer({ navigate, onQuote }) {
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

export default function App() {
  const [route, navigate, transitioning] = useRoute()
  const [quoteOpen, setQuoteOpen] = useState(false)
  const pages = {
    '/': <Home navigate={navigate} onQuote={() => setQuoteOpen(true)} />,
    '/about': <About onQuote={() => setQuoteOpen(true)} />,
    '/services': <Services onQuote={() => setQuoteOpen(true)} />,
    '/specifications': <Specifications onQuote={() => setQuoteOpen(true)} navigate={navigate} />,
    '/contact': <Contact />,
  }
  return (
    <div className={`app ${transitioning ? 'is-transitioning' : ''}`}>
      <Header route={route} navigate={navigate} onQuote={() => setQuoteOpen(true)} />
      <main key={route} className="page-enter">{pages[route]}</main>
      <Footer navigate={navigate} onQuote={() => setQuoteOpen(true)} />
      <QuoteModal open={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </div>
  )
}
