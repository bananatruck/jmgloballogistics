import { ArrowRight, Check } from 'lucide-react'
import { services } from '../data'
import { CtaBand, PageHero, Process, Reveal, SectionTitle } from '../ui'

const serviceImages = [
  '/assets/port-operations.webp', '/assets/air-freight.webp', '/assets/highway-truck.webp',
  '/assets/container-yard.webp', '/assets/road-freight-illustration.webp', '/assets/port-operations.webp',
]

export default function Services({ onQuote }) {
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
