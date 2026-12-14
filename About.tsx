import { ServiceGrid, Cta } from '../components/ui'
export default function About() {
  return (<>
    <section className="wrap pb-10 pt-32"><h1 className="mb-4 text-4xl font-bold md:text-6xl">About Ejims Solar Solutions</h1>
      <p className="font-head text-xl text-cyan">Smart solutions, powering tomorrow.</p>
      <p className="mt-4 max-w-2xl text-lg text-muted">We are a solar and electrical business on Wetheral Road, Owerri, offering installation, equipment sales and maintenance for homes and businesses.</p></section>
    <section className="wrap sec grid gap-4 md:grid-cols-3">
      {[['Our mission', 'To provide practical electrical and solar energy solutions that suit each customer’s needs.'], ['Our commitment', 'To give careful attention to electrical and solar work, from first enquiry to maintenance.'], ['Our approach', 'We start by listening: what you want to power, your property and your concerns.']].map(([h, t]) => <div key={h} className="card reveal"><h2 className="mb-2 text-xl font-bold">{h}</h2><p className="text-muted">{t}</p></div>)}
    </section>
    <section className="wrap"><h2 className="h2">What we do</h2><ServiceGrid /></section>
    <Cta />
  </>)
}
