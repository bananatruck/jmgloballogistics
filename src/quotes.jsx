import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Check, ChevronRight, Mail, X } from 'lucide-react'
import { services } from './data'
import { CONTACT_EMAIL, emailInstead, sendInquiry } from './inquiry'
import { Button, Eyebrow } from './ui'

/** Tracks one form: 'idle', 'sending', 'sent' or 'failed'. */
export function useInquiry() {
  const [state, setState] = useState({ status: 'idle' })
  const send = async (subject, payload) => {
    setState({ status: 'sending' })
    const sent = await sendInquiry(subject, payload)
    setState({ status: sent ? 'sent' : 'failed', email: emailInstead(subject, payload) })
  }
  return { ...state, send, reset: () => setState({ status: 'idle' }) }
}

export function SendFailed({ inquiry }) {
  if (inquiry.status !== 'failed') return null
  return (
    <p className="form-failed" role="alert">
      <b>Your enquiry was not sent.</b> Please <a href={inquiry.email}>email it to {CONTACT_EMAIL}</a> (your details are filled in) or call <a href="tel:+919896318688">+91 9896318688</a>.
    </p>
  )
}

export function QuotePanel({ onQuote }) {
  const inquiry = useInquiry()
  const submit = (e) => {
    e.preventDefault()
    const details = Object.fromEntries(new FormData(e.currentTarget))
    inquiry.send(`Quick Quote: ${details.origin} → ${details.destination}`, details)
  }
  return (
    <div className="quote-panel">
      <h2 className="quote-panel-label"><Mail size={18} />Get a quick quote</h2>
      <form onSubmit={submit} className="quote-panel-fields">
        <label className="quote-field">From<input name="origin" required maxLength={100} placeholder="Origin city or port" /></label>
        <label className="quote-field">To<input name="destination" required maxLength={100} placeholder="Destination city or port" /></label>
        <label className="quote-field">Mode
          <select name="service">{services.slice(0, 3).map((service) => <option key={service.title}>{service.title}</option>)}</select>
        </label>
        <label className="quote-field">Work email<input name="email" required type="email" autoComplete="email" maxLength={100} placeholder="you@company.com" /></label>
        <button type="submit" className="quote-panel-btn" disabled={inquiry.status === 'sending'}>
          {inquiry.status === 'sending' ? 'Sending…' : <>Get quote <ArrowRight size={16} /></>}
        </button>
      </form>
      {inquiry.status === 'sent' && <p className="form-sent" role="status"><Check size={16} /> Sent. We will reply to your email address.</p>}
      <SendFailed inquiry={inquiry} />
      <button type="button" className="quote-panel-expand" onClick={onQuote}>Need a detailed quote? <ChevronRight size={14} /></button>
    </div>
  )
}

export function QuoteModal({ onClose }) {
  const dialog = useRef(null)
  const inquiry = useInquiry()
  useEffect(() => {
    const element = dialog.current
    element.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
      element.close()
    }
  }, [])
  const submit = (e) => {
    e.preventDefault()
    const details = Object.fromEntries(new FormData(e.currentTarget))
    inquiry.send(`Quote Request: ${details.from} → ${details.to}`, details)
  }
  return (
    <dialog ref={dialog} className="quote-modal" aria-labelledby="quote-title" onCancel={onClose} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="quote-modal-inner">
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close"><X size={20} /></button>
        {inquiry.status === 'sent' ? (
          <div className="quote-success" role="status">
            <span><Check size={28} /></span>
            <Eyebrow>Inquiry Received</Eyebrow>
            <h2 id="quote-title">Your quote request is sent!</h2>
            <p>Our logistics specialists have received your request and will email a detailed proposal directly to your inbox within one business day.</p>
            <Button onClick={onClose}>Done</Button>
          </div>
        ) : (
          <>
            <Eyebrow>Request a quote</Eyebrow>
            <h2 id="quote-title">Where can we take you?</h2>
            <p>Share the essentials. We’ll build the route.</p>
            <form onSubmit={submit}>
              <div className="field-row"><label>From<input name="from" required maxLength={100} placeholder="City or port" /></label><label>To<input name="to" required maxLength={100} placeholder="City or port" /></label></div>
              <label>Service<select name="service">{services.slice(0, 3).map((service) => <option key={service.title}>{service.title}</option>)}</select></label>
              <div className="field-row"><label>Your name<input name="name" required autoComplete="name" maxLength={100} placeholder="Full name" /></label><label>Work email<input name="email" required type="email" autoComplete="email" maxLength={100} placeholder="you@company.com" /></label></div>
              <SendFailed inquiry={inquiry} />
              <Button type="submit" disabled={inquiry.status === 'sending'}>{inquiry.status === 'sending' ? 'Sending…' : <>Get my quote <ArrowRight size={16} /></>}</Button>
            </form>
          </>
        )}
      </div>
    </dialog>
  )
}
