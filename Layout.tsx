import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { Menu, X, MessageCircle } from 'lucide-react'
import { wa, waFor, TEL, PHONE, services, MAP } from '../data'
const links = [['/', 'Home'], ['/about', 'About Us'], ['/services', 'Services'], ['/contact', 'Contact']]
const Brand = () => <Link to="/" className="font-head text-xl font-bold">EJIMS <span className="text-cyan">Solar Solutions</span></Link>
export default function Layout() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  useEffect(() => {
    const f = () => setSolid(window.scrollY > 20)
    window.addEventListener('scroll', f); return () => window.removeEventListener('scroll', f)
  }, [])
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' }); setOpen(false)
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }))
    document.querySelectorAll('.reveal').forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [pathname])
  return (<>
    <header className={`fixed inset-x-0 top-0 z-20 transition ${solid || open ? 'bg-navy shadow-lg' : ''}`}>
      <div className="wrap flex items-center justify-between py-4">
        <Brand />
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">{open ? <X /> : <Menu />}</button>
        <nav className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-full flex-col gap-4 bg-navy p-5 md:static md:flex md:flex-row md:items-center md:bg-transparent md:p-0`}>
          {links.map(([to, label]) => <NavLink key={to} to={to} onClick={() => setOpen(false)} className={({ isActive }) => isActive ? 'text-cyan' : ''}>{label}</NavLink>)}
          <a className="btn !py-2" href={wa()} target="_blank" rel="noreferrer">Request a Quote</a>
        </nav>
      </div>
    </header>
    <main key={pathname} className="page min-h-screen"><Outlet /></main>
    <footer className="border-t border-silver/15 bg-deep pb-24 pt-12">
      <div className="wrap grid gap-8 md:grid-cols-4">
        <div><Brand /><p className="mt-2 text-muted">Solar installation, equipment sales, maintenance and electrical services.</p></div>
        <div className="grid content-start">{links.map(([to, l]) => <Link key={to} to={to}>{l}</Link>)}</div>
        <div className="grid content-start">{services.map(s => <a key={s.title} href={waFor(s.title)}>{s.title}</a>)}</div>
        <div className="grid content-start"><a href={TEL}>{PHONE}</a><a href={wa()}>WhatsApp us</a><a href={MAP}>Wetheral Road, Owerri 460001, Imo State</a></div>
      </div>
      <p className="wrap mt-8 text-sm text-muted">© {new Date().getFullYear()} Ejims Solar Solutions</p>
    </footer>
    <a href={wa()} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="fixed bottom-5 right-5 z-20 rounded-full bg-[#25D366] p-4 text-navy shadow-xl"><MessageCircle /></a>
  </>)
}
