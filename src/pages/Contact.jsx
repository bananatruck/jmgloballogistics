import { useState } from 'react'
import { ArrowRight, Check, Clock3, Mail, MapPin, Phone } from 'lucide-react'
import { services } from '../data'
import { sendInquiry } from '../inquiry'
import { Button, Eyebrow, Reveal, SectionTitle } from '../ui'

export default function Contact() {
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
