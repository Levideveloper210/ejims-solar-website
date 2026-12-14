import { ServiceGrid, QuoteForm } from '../components/ui'
export default function Services() {
  return (<>
    <section className="wrap pb-16 pt-32"><h1 className="mb-8 text-4xl font-bold md:text-6xl">Solar and electrical services</h1><ServiceGrid detail /></section>
    <section className="wrap sec max-w-2xl"><h2 className="h2">Request a quote</h2><QuoteForm /></section>
  </>)
}
