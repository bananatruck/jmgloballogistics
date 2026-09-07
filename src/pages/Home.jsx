import { useEffect, useRef } from 'react'
import { ArrowRight, Clock3, Globe2, Search, ShieldCheck } from 'lucide-react'
import { services } from '../data'
import { QuotePanel } from '../quotes'
import { Button, CtaBand, Eyebrow, Process, Reveal, SectionTitle } from '../ui'

const previewImages = ['/assets/port-operations.webp', '/assets/air-freight.webp', '/assets/highway-truck.webp']

const reasons = [
  [Globe2, 'Global reach', 'A trusted worldwide network across 150+ countries and every major trade lane.', '150+ countries'],
  [Search, 'Real-time visibility', 'Live updates and complete shipment visibility at every milestone.', '24/7 tracking'],
  [ShieldCheck, 'Cargo protected', 'Expert handling and end-to-end coverage for total peace of mind.', '98% on-time'],
  [Clock3, 'Always available', 'A responsive operations team whenever and wherever you need us.', '24/7 support'],
]

export default function Home({ navigate, onQuote }) {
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
        <video ref={videoRef} autoPlay muted loop playsInline poster="/assets/jmgl-ocean-poster.webp">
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
          {reasons.map(([Icon, title, text, stat], i) => (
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
