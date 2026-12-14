import { FormEvent } from 'react'
import { services, waFor, wa, TEL } from '../data'
export const ServiceGrid = ({ detail = false }) => (
  <div className="grid gap-4 md:grid-cols-12">
    {services.map((s, i) => (
      <article key={s.title} className={`card reveal flex flex-col items-start gap-3 ${i < 2 ? 'md:col-span-6' : 'md:col-span-6 lg:col-span-3'}`}>
        <s.icon className="text-cyan" size={i < 2 ? 44 : 30} aria-hidden />
        <h3 className="text-xl font-semibold">{s.title}</h3>
        <p className="text-muted">{s.text}</p>
        {detail && <p className="text-silver">{s.benefit}</p>}
        <a className="mt-auto font-bold text-cyan underline" href={waFor(s.title)} target="_blank" rel="noreferrer">Request a quote</a>
      </article>
    ))}
  </div>
)
export const Cta = () => (
  <section className="wrap sec"><div className="reveal rounded-3xl bg-electric p-8 md:p-14">
    <h2 className="h2">Ready to make the switch to smarter energy?</h2>
    <p className="mb-6">Let's discuss your solar installation, electrical service or maintenance needs.</p>
    <div className="flex flex-wrap gap-3">
      <a className="btn !bg-navy" href={wa()} target="_blank" rel="noreferrer">Request a Quote</a>
      <a className="btn ghost" href={TEL}>Contact EJIMS</a>
    </div>
  </div></section>
)
export function QuoteForm() {
  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    window.open(wa(`Hello EJIMS Solar Solutions, I'd like a quote.\nName: ${d.get('name')}\nPhone: ${d.get('phone')}\nService: ${d.get('service')}\nLocation: ${d.get('location')}\nDetails: ${d.get('details')}`), '_blank', 'noopener')
  }
  return (
    <form onSubmit={send} className="card grid gap-4">
      <label>Full name<input className="field" name="name" required /></label>
      <label>Phone number<input className="field" name="phone" type="tel" required pattern="[0-9+ ]{10,17}" title="Enter a valid phone number" /></label>
      <label>Service required<select className="field" name="service" required>{services.map(s => <option key={s.title}>{s.title}</option>)}</select></label>
      <label>Location<input className="field" name="location" required /></label>
      <label>What do you need?<textarea className="field" name="details" rows={4} required /></label>
      <button className="btn justify-center">Send on WhatsApp</button>
      <p className="text-sm text-muted">This opens WhatsApp with your details filled in. Press send there.</p>
    </form>
  )
}
