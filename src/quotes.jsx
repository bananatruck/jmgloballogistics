import { useEffect, useState } from 'react'
import { ArrowRight, Check, ChevronRight, Mail, X } from 'lucide-react'
import { services } from './data'
import { sendInquiry } from './inquiry'
import { Button, Eyebrow } from './ui'

export function QuotePanel({ onQuote }) {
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

export function QuoteModal({ open, onClose }) {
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
