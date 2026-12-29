import { useEffect, useState } from 'react'
import { ArrowRight, Clock3, Globe2, Search, ShieldCheck } from 'lucide-react'
import { services } from '../data'
import { QuotePanel } from '../quotes'
import { CtaBand, Eyebrow, Link, LinkButton, Process, Reveal, SectionTitle } from '../ui'

const previewImages = ['/assets/port-operations.webp', '/assets/air-freight.webp', '/assets/highway-truck.webp']

const reasons = [
  [Globe2, 'Global reach', 'A trusted worldwide network across 150+ countries and every major trade lane.', '150+ countries'],
  [Search, 'Real-time visibility', 'Live updates and complete shipment visibility at every milestone.', '24/7 tracking'],
  [ShieldCheck, 'Cargo protected', 'Expert handling and end-to-end coverage for total peace of mind.', '98% on-time'],
  [Clock3, 'Always available', 'A responsive operations team whenever and wherever you need us.', '24/7 support'],
]

export default function Home({ onQuote }) {
  const [playVideo, setPlayVideo] = useState(false)
  // The poster is enough on phones, on slow or metered connections, and for
  // people who asked for less motion.
  useEffect(() => {
    const wide = window.matchMedia('(min-width: 900px) and (prefers-reduced-motion: no-preference)').matches
    const { saveData, effectiveType } = navigator.connection ?? {}
    if (wide && !saveData && !/2g|3g/.test(effectiveType)) setPlayVideo(true)
  }, [])
  return (
    <div className="home-immersive">
      <div className="home-media" aria-hidden="true">
        <img src="/assets/jmgl-ocean-poster.webp" width="1280" height="720" alt="" fetchpriority="high" />
        {playVideo && <video src="/assets/jmgl-ocean-loop.mp4" autoPlay muted loop playsInline onError={() => setPlayVideo(false)} />}
      </div>
      <section className="hero">
        <div className="hero-content">
          <div className="hero-copy">
            <Eyebrow light>Global logistics, precisely delivered</Eyebrow>
            <h1>Move without<br /><em>boundaries.</em></h1>
            <p>Intelligent freight solutions across ocean, air and ground—built around your business, delivered without compromise.</p>
            <div className="hero-actions">
              <LinkButton variant="light" to="/services">Explore services <ArrowRight size={17} /></LinkButton>
            </div>
          </div>
          <div className="hero-status">
            <span className="status-pulse" />
            <div><small>NETWORK STATUS</small><strong>150+ routes active</strong></div>
          </div>
        </div>
        <QuotePanel onQuote={onQuote} />
      </section>

      <section className="trust-strip home-trust-strip" aria-label="At a glance">
        <b>Trusted by companies worldwide</b>
        <span>Global Logistics, Precisely Delivered</span>
        <span>150+ Active Routes</span>
      </section>

      <section className="section why-section">
        <Reveal>
          <div className="home-section-heading">
            <SectionTitle eyebrow="Why JM Global" title={<>A living network,<br />built around your cargo.</>} copy="One connected team, complete visibility, and reliable execution from origin to final mile." />
            <div className="network-pulse-card">
              <img src="/assets/jmgl-logo.webp" width="400" height="400" alt="" />
              <div><b>Global control tower</b><small>All systems operational</small></div>
            </div>
          </div>
        </Reveal>
        <div className="feature-grid">
          {reasons.map(([Icon, title, text, stat], i) => (
            <Reveal className={`feature-card feature-card-${i + 1}`} delay={i * 80} key={title}>
              <div className="feature-top"><Icon size={28} /></div>
              <h3>{title}</h3><p>{text}</p><small>{stat}</small>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section services-preview">
        <Reveal>
          <div className="title-row">
            <SectionTitle eyebrow="Our expertise" title="Every mode. One partner." copy="Integrated logistics solutions designed around the exact needs of your cargo." />
            <LinkButton variant="outline" to="/services">View all services <ArrowRight size={16} /></LinkButton>
          </div>
        </Reveal>
        <div className="service-preview-grid">
          {services.slice(0, 3).map((service, i) => {
            const Icon = service.icon
            return (
              <Reveal className="service-preview-card" delay={i * 90} key={service.title}>
                <div className={`service-art art-${i + 1}`}>
                  <img src={previewImages[i]} alt="" loading="lazy" />
                  <span className="service-art-wash" />
                  <Icon size={46} />
                </div>
                <div className="service-card-body">
                  <small>{service.code}</small>
                  <h3>{service.title}</h3>
                  <p>{service.summary}</p>
                  <Link to="/services" aria-label={`Discover more about ${service.title}`}>Discover more <ArrowRight size={15} /></Link>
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
