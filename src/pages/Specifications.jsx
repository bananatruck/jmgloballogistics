import { useMemo, useState } from 'react'
import { ArrowRight, Box, ChevronDown } from 'lucide-react'
import { containers, filters } from '../data'
import { Eyebrow, LinkButton, PageHero } from '../ui'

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
        <h2>{container.name}</h2>
        <p>{container.description}</p>
        <div className="quick-specs">
          <div><span>Outside length</span><b>{unit === 'metric' ? imperialToMetric(container.length[1]) : container.length[1]}</b></div>
          <div><span>Tare weight</span><b>{unit === 'metric' ? imperialToMetric(container.tare, 'weight') : container.tare}</b></div>
          <div><span>Max cargo</span><b>{unit === 'metric' ? imperialToMetric(container.maxCargo, 'weight') : container.maxCargo}</b></div>
        </div>
        <button className="details-toggle" onClick={onToggle} aria-expanded={expanded}>{expanded ? 'Hide details' : 'View full details'} <ChevronDown size={17} /></button>
      </div>
      <div className="spec-details" inert={expanded ? undefined : ''}>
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

export default function Specifications() {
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
        <img className="spec-logo-mark" src="/assets/jmgl-logo.webp" width="400" height="400" alt="" />
        <div className="spec-toolbar">
          <div className="filter-scroll">
            {filters.map((item) => <button key={item} aria-pressed={filter === item} className={filter === item ? 'active' : ''} onClick={() => { setFilter(item); setExpanded(null) }}>{item === 'all' ? 'All containers' : item}</button>)}
          </div>
          <div className="unit-toggle">
            <button aria-pressed={unit === 'imperial'} className={unit === 'imperial' ? 'active' : ''} onClick={() => setUnit('imperial')}>Imperial</button>
            <button aria-pressed={unit === 'metric'} className={unit === 'metric' ? 'active' : ''} onClick={() => setUnit('metric')}>Metric</button>
          </div>
        </div>
        <div className="results-count" role="status"><span>{visible.length} configurations</span><span>Displaying {unit} units</span></div>
        <div className="spec-list">
          {visible.map((container) => <SpecCard container={container} unit={unit} expanded={expanded === container.name} onToggle={() => setExpanded(expanded === container.name ? null : container.name)} key={container.name} />)}
        </div>
        <div className="custom-container">
          <div><Eyebrow>Need a custom solution?</Eyebrow><h2>Not sure which container fits?</h2><p>Our specialists will match your cargo to the safest, most efficient configuration.</p></div>
          <LinkButton to="/contact">Talk to an expert <ArrowRight size={16} /></LinkButton>
        </div>
      </section>
    </>
  )
}
