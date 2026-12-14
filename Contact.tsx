import { QuoteForm } from '../components/ui'
import { wa, TEL, PHONE, MAP } from '../data'
export default function Contact() {
  return (
    <section className="wrap grid gap-10 pb-20 pt-32 md:grid-cols-2">
      <div><h1 className="mb-6 text-4xl font-bold md:text-5xl">Contact Ejims Solar Solutions</h1>
        <p>Wetheral Road, Owerri 460001, Imo State, Nigeria<br />Plus code: F2JR+53 Owerri</p>
        <p className="my-4">Phone and WhatsApp: {PHONE}<br />Google rating: 5.0/5 (3 reviews)<br />Opens 7 AM on Monday</p>
        <div className="mb-6 flex flex-wrap gap-3"><a className="btn" href={TEL}>Call now</a><a className="btn ghost" href={wa()} target="_blank" rel="noreferrer">WhatsApp</a><a className="btn ghost" href={MAP} target="_blank" rel="noreferrer">Get directions</a></div>
        <iframe title="Business location map" loading="lazy" className="h-72 w-full rounded-2xl border-0" src="https://www.google.com/maps?q=F2JR%2B53+Owerri&output=embed" />
      </div>
      <QuoteForm />
    </section>
  )
}
