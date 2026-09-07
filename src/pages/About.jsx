import { ArrowRight, Sparkles } from 'lucide-react'
import { trustStats } from '../data'
import { Button, CtaBand, Eyebrow, PageHero, Reveal, SectionTitle } from '../ui'

const values = [
  ['01', 'Clarity', 'Straight answers, visible progress and no avoidable surprises.'],
  ['02', 'Ownership', 'One accountable team sees every shipment all the way through.'],
  ['03', 'Ingenuity', 'We find the smarter route when the obvious one is not enough.'],
  ['04', 'Care', 'Every shipment represents a promise to someone. We treat it that way.'],
]

export default function About({ onQuote }) {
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
            {values.map((value, i) => (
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
