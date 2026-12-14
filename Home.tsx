import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import { wa, reviews, photos } from '../data'
import { ServiceGrid, Cta } from '../components/ui'
export default function Home() {
  return (<>
    <section className="relative flex min-h-[100svh] items-center overflow-hidden pb-14 pt-20">
      <div className="hero-bg" aria-hidden />
      <div className="wrap relative grid w-full items-center gap-6 lg:grid-cols-2">
        <div className="hero-art mx-auto lg:order-last" role="img" aria-label="Ejims Electrical: smart solutions, powering tomorrow" />
        <div>
          <h1 className="text-3xl font-bold uppercase md:text-5xl">Powering your future with smart energy solutions.</h1>
          <p className="my-5 max-w-xl text-lg text-silver">Reliable solar installations, electrical services and expert maintenance solutions designed to keep your home and business powered.</p>
          <div className="flex flex-wrap gap-3">
            <a className="btn" href={wa()} target="_blank" rel="noreferrer">Request a Quote</a>
            <Link className="btn ghost" to="/services">Explore Our Services</Link>
          </div>
          <p className="mt-5 text-silver"><span className="text-amber-400">★★★★★</span> 5.0 Google rating from 3 customer reviews</p>
        </div>
      </div>
    </section>
    <section className="wrap sec reveal grid gap-8 md:grid-cols-2">
      <h2 className="text-4xl font-bold md:text-5xl">Reliable energy. Smarter solutions.</h2>
      <p className="text-lg text-muted">At Ejims Solar Solutions, we are committed to providing practical electrical and solar energy solutions. From solar installations to equipment sales and maintenance, we help customers explore dependable energy solutions for their homes and businesses.</p>
    </section>
    <section className="wrap sec"><h2 className="h2">Our services</h2><ServiceGrid /></section>
    <section className="bg-deep"><div className="wrap sec reveal">
      <h2 className="h2">Why customers choose EJIMS</h2>
      <ul className="grid gap-4 text-lg md:grid-cols-2">
        {['Customer-focused service', 'Professional approach', 'Solar installation experience', 'Electrical and solar solutions', 'Maintenance support', 'Convenient Owerri location'].map(x => <li key={x} className="flex gap-3 border-b border-silver/15 pb-3"><Check className="text-cyan" />{x}</li>)}
      </ul>
    </div></section>
    {photos.length > 0 && <section className="wrap sec"><h2 className="h2">Solar gallery</h2><p className="mb-4 text-muted">Illustrative images, not EJIMS projects.</p>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">{photos.map(p => <img key={p} src={`/gallery/${p}`} alt="Illustrative solar installation" loading="lazy" className="aspect-[4/3] rounded-xl object-cover" />)}</div></section>}
    <section className="wrap sec"><h2 className="h2">Google reviews: 5.0 out of 5</h2><p className="mb-6 text-muted">From 3 reviews</p>
      <div className="grid gap-4 md:grid-cols-3">{reviews.map(([n, t]) => <figure key={n} className="card reveal"><p className="text-amber-400" aria-label="5 stars">★★★★★</p><blockquote className="my-3">“{t}”</blockquote><figcaption className="font-bold text-silver">{n}</figcaption></figure>)}</div>
    </section>
    <Cta />
  </>)
}
