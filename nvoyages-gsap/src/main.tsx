import { AnimatePresence, motion, MotionConfig, useMotionValue } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Link, NavLink, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { contact, img, inr, wa, pics, projects, places, packs } from './data';
import { useState as useFilter } from 'react';
import { Hero } from './motion';
import { Loader, Process, Vines, Wordmark } from './extra';
import { Card, Count, Fade, Form, Picture } from './ui';
import './style.css';

const nav = [['/', 'Home'], ['/destinations', 'Destinations'], ['/homes', 'Holiday Homes'], ['/packages', 'Packages'], ['/blogs', 'Blogs'], ['/contact', 'Let’s Team Up']];

function Header() {
  const [open, setOpen] = useState(false), [solid, setSolid] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => { setOpen(false); scrollTo({ top: 0, behavior: 'instant' }); }, [pathname]);
  useEffect(() => { const s = () => setSolid(scrollY > 40); addEventListener('scroll', s); return () => removeEventListener('scroll', s); }, []);
  const hero = pathname === '/' || pathname.startsWith('/stay/');
  const links = nav.map(([to, t]) => <NavLink key={to} to={to} className={({ isActive }) => 'border-b py-1 transition-colors ' + (isActive ? 'border-current' : 'border-transparent hover:border-current')}>{t}</NavLink>);
  return <header className={'fixed inset-x-0 top-0 z-40 transition-colors duration-500 ' + (solid || !hero ? 'bg-paper text-ink' : 'text-white')}>
    <div className="wrap flex h-20 items-center justify-between">
      <Link to="/" className="font-serif text-2xl">Nvoyages</Link>
      <nav className="hidden items-center gap-8 text-sm lg:flex">{links}<a href={wa('I would like to book a stay')} className="btn">Book now</a></nav>
      <button className="lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu"><Menu /></button>
    </div>
    <AnimatePresence>{open && <motion.nav initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 flex h-dvh flex-col items-center justify-center gap-6 bg-ink font-serif text-4xl text-white">
      <button className="absolute right-6 top-6" onClick={() => setOpen(false)} aria-label="Close menu"><X /></button>{links}</motion.nav>}</AnimatePresence>
  </header>;
}

const Title = ({ label, text }: { label: string; text: string }) => <Fade className="mb-12"><p className="label mb-4">{label}</p><h2 className="max-w-2xl text-4xl md:text-6xl">{text}</h2></Fade>;

const Intro = () => <section className="wrap grid items-center gap-12 py-24 md:grid-cols-2">
  <Picture id={projects[5].image} alt={projects[5].name} className="aspect-[4/5]" />
  <div><Title label="Who we are" text="Your gateway to premium holiday homes." />
    <Fade><p className="leading-8 text-stone">Nvoyages Tours &amp; Travels offers carefully selected holiday homes in Ooty, Wayanad and Coorg. A passion for hospitality and strong local knowledge help you plan weekend breaks, family holidays and romantic escapes, with personal service at affordable prices.</p>
    <div className="mt-10 grid grid-cols-3 gap-4 border-t border-ink/15 pt-6">
      {([[projects.length, 'Holiday homes'], [3, 'Stay locations'], [packs.length, 'Tour packages']] as const).map(([n, t]) => <div key={t}><b className="font-serif text-5xl font-normal"><Count to={n} /></b><p className="mt-2 text-xs text-stone">{t}</p></div>)}
    </div></Fade></div></section>;

function Places({ sel, onPick }: { sel: string; onPick: (n: string) => void }) {
  const row = useRef<HTMLDivElement>(null);
  const move = (dir: number) => row.current!.scrollBy({ left: dir * row.current!.clientWidth * .8, behavior: 'smooth' });
  return <section className="wrap py-24"><Title label="Destinations" text="Where would you like to go?" />
  <div className="relative">
  <button onClick={() => move(-1)} aria-label="Scroll left" className="absolute -left-3 md:-left-5 top-[40%] z-10 grid h-10 w-10 -translate-y-1/2 place-content-center rounded-full bg-paper/90 text-ink shadow-md hover:bg-sand">←</button>
  <button onClick={() => move(1)} aria-label="Scroll right" className="absolute -right-3 md:-right-5 top-[40%] z-10 grid h-10 w-10 -translate-y-1/2 place-content-center rounded-full bg-paper/90 text-ink shadow-md hover:bg-sand">→</button>
  <div ref={row} className="thin flex snap-x gap-4 overflow-x-auto pb-4">
  {[...['Wayanad', 'Ooty', 'Coorg'].map(n => [n, projects.find(p => p.area === n)!.image]), ...places].map(([n, pic]) => {
    return <button key={n} onClick={() => onPick(n)} aria-pressed={sel === n} className="group w-[70vw] shrink-0 snap-start text-left sm:w-64">
      <div className={'aspect-[4/3] overflow-hidden border-2 bg-sand ' + (sel === n ? 'border-ink' : 'border-transparent')}>{pic && <img loading="lazy" src={pic} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />}</div><p className={'mt-2 font-serif text-2xl ' + (sel === n ? 'underline' : '')}>{n}</p></button>;
  })}</div></div></section>;
}

const Packs = () => <section className="wrap py-24"><Title label="Packages" text="Hand-picked packages." /><div className="grid gap-8 md:grid-cols-3">
  {packs.map(p => <Fade key={p.name}><a className="group block" href={wa('I am interested in: ' + p.name)}><Picture id={p.image} alt={p.name} className="aspect-[4/3]" />
    <h3 className="mt-4 text-3xl">{p.name}</h3><p className="mt-1 text-sm text-stone">{p.nights} nights, {p.nights + 1} days · From {inr(p.price)}</p><span className="text-sm underline">Enquire</span></a></Fade>)}</div></section>;

function Homes() {
  const [loc, setLoc] = useFilter(new URLSearchParams(useLocation().search).get('loc') ?? '');
  const [type, setType] = useFilter(''), [guests, setGuests] = useFilter(0), [max, setMax] = useFilter(999999);
  const list = projects.filter(p => (!loc || p.area === loc) && (!type || p.type === type) && p.max >= guests && p.price <= max);
  const pick = (label: string, value: string | number, set: (v: string) => void, opts: (readonly [string | number, string])[]) =>
    <label className="label">{label}<select value={value} onChange={e => set(e.target.value)}>{opts.map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select></label>;
  const same = (a: (string | number)[]) => a.map(v => [v, String(v)] as const);
  return <section className="wrap py-20"><Title label="Holiday homes" text="Find your stay." />
    <div className="mb-6 grid gap-6 md:grid-cols-4">
      {pick('Location', loc, setLoc, [['', 'All'], ...same(['Wayanad', 'Ooty', 'Coorg'])])}
      {pick('Property type', type, setType, [['', 'All'], ...same(['Villa', 'Cottage', 'Resort', 'Homes', 'Stay', 'View'])])}
      {pick('Guests', guests, v => setGuests(+v), [[0, 'Any'], ...same([2, 4, 6, 10, 15, 30])])}
      {pick('Starting price', max, v => setMax(+v), [[999999, 'No limit'], [5000, 'Up to ₹5,000'], [10000, 'Up to ₹10,000'], [15000, 'Up to ₹15,000']])}
    </div><p className="mb-8 text-sm text-stone">{list.length ? `${list.length} stays` : 'No stays match your filters.'}</p>
    <div className="grid gap-8 md:grid-cols-3">{list.map(p => <Card key={p.slug} p={p} />)}</div></section>;
}

function Share({ place }: { place: string }) {
  const [done, setDone] = useFilter(false);
  const url = window.location.href.split('#')[0] + '#/stays/' + encodeURIComponent(place);
  return <div className="mb-8 flex flex-wrap items-center gap-3">
    <button className="btn" onClick={() => navigator.clipboard.writeText(url).then(() => setDone(true), () => window.prompt('Copy this link', url))}>{done ? 'Link copied' : 'Copy link'}</button>
    <a className="btn" href={'https://wa.me/?text=' + encodeURIComponent(`Nvoyages stays in ${place}: ${url}`)} target="_blank" rel="noreferrer">Share on WhatsApp</a>
    <Link to={'/stays/' + encodeURIComponent(place)} className="text-sm underline">Open {place} page</Link></div>;
}

function Explore({ only }: { only?: string }) {
  const [sel, setSel] = useFilter(only ?? ''), [q, setQ] = useFilter(''), [guests, setGuests] = useFilter(0), [max, setMax] = useFilter(999999), [all, setAll] = useFilter(false);
  const out = useRef<HTMLElement>(null);
  const list = projects.filter(p => (!sel || p.area === sel) && (p.name + ' ' + p.place).toLowerCase().includes(q.trim().toLowerCase()) && p.max >= guests && p.price <= max);
  const pick = (n: string) => { setSel(n === sel ? '' : n); setAll(false); out.current?.scrollIntoView({ behavior: 'smooth' }); };
  const names = ['Wayanad', 'Ooty', 'Coorg', ...places.map(x => x[0])];
  const clear = () => { setSel(only ?? ''); setQ(''); setGuests(0); setMax(999999); };
  return <>{!only && <Places sel={sel} onPick={pick} />}
    <section ref={out} className="wrap scroll-mt-24 py-24"><Title label="Holiday homes" text={sel ? 'Stays in ' + sel : 'Find your stay.'} />
      {sel && <Share key={sel} place={sel} />}
      {only && <p className="mb-6"><Link to="/destinations" className="text-sm underline">← All destinations</Link></p>}
      <div className="mb-6 grid items-end gap-5 md:grid-cols-5">
        <label className="label">Search<input value={q} placeholder="Name or place" onChange={e => setQ(e.target.value)} /></label>
        {!only && <label className="label">Destination<select value={sel} onChange={e => setSel(e.target.value)}><option value="">All destinations</option>{names.map(n => <option key={n}>{n}</option>)}</select></label>}
        <label className="label">Guests<select value={guests} onChange={e => setGuests(+e.target.value)}>{[0, 2, 4, 6, 10, 15, 30].map(n => <option key={n} value={n}>{n || 'Any'}</option>)}</select></label>
        <label className="label">Starting price<select value={max} onChange={e => setMax(+e.target.value)}>{[999999, 5000, 10000, 15000].map(n => <option key={n} value={n}>{n > 99999 ? 'No limit' : 'Up to ' + inr(n)}</option>)}</select></label>
        <button className="btn justify-center" onClick={clear}>Clear</button>
      </div>
      <p role="status" className="mb-6 text-sm text-stone">{list.length} stays found</p>
      {!list.length && <a className="btn" href={wa('Do you have stays in ' + (sel || q || 'my destination') + '?')}>Ask us on WhatsApp</a>}
      <div className="grid gap-8 md:grid-cols-3">{list.slice(0, all ? list.length : 6).map(p => <Card key={p.slug} p={p} />)}</div>
      {!all && list.length > 6 && <p className="mt-12 text-center"><button className="btn" onClick={() => setAll(true)}>Show all {list.length} stays</button></p>}
    </section></>;
}

function Stays() {
  const place = useParams().place ?? '';
  return <Explore key={place} only={place} />;
}

function Home() {
  return <><Hero /><Intro /><Explore /><Process /><Packs />
    <div className="wrap border-t border-ink/15 py-24 text-center"><h2 className="mb-6 text-5xl">Ready for your next getaway?</h2><a className="btn" href={wa('Please help me choose a stay')}>Chat on WhatsApp</a></div></>;
}

function Detail() {
  const p = projects.find(x => x.slug === useParams().slug);
  if (!p) return <div className="wrap py-40">Stay not found. <Link to="/homes" className="underline">All stays</Link></div>;
  return <>
    <section className="relative flex h-[75svh] items-end bg-ink text-white"><img key={p.slug} src={p.image} alt={p.name} className="absolute inset-0 h-full w-full object-cover opacity-70" /><div className="wrap relative pb-14"><p className="mb-3 text-xs uppercase tracking-widest">{p.place}</p><h1 className="text-5xl md:text-7xl">{p.name}</h1></div></section>
    <section className="wrap grid gap-12 py-24 md:grid-cols-2"><div><Title label="Overview" text={'From ' + inr(p.price)} /><p className="mb-6">{p.text}</p>
      {[['Location', p.place], ['Rooms', p.rooms], ['Guests', p.guests]].map(([k, v]) => <div key={k} className="flex justify-between border-b border-ink/15 py-4"><span className="label">{k}</span><span>{v}</span></div>)}</div>
      <Form key={p.slug} subject={'Booking enquiry: ' + p.name} fields={['Name', 'Phone', 'Date', 'Message']} button="Send on WhatsApp" /></section>
  </>;
}

const Contact = () => <section className="wrap grid gap-16 py-20 md:grid-cols-2"><div><Title label="Contact" text="Let’s team up." />
  <p><b>India:</b> Ayyanthole P.O, Thrissur, Kerala<br />Thooppinmoola, Poothole, Thrissur 680004</p><p className="my-4"><b>Dubai:</b> Al Abbas Building, Room 203, Burjman, UAE</p>
  <p>+91 9633 999 032<br />+91 808 992 9333<br />+91 9633 999 567<br />info@nvoyages.com<br />nvoyages@gmail.com</p>
  <iframe title="Office map" loading="lazy" className="mt-6 h-64 w-full grayscale" src={'https://maps.google.com/maps?output=embed&q=' + encodeURIComponent('Poothole, Thrissur 680004')} /></div>
  <Form fields={['Name', 'Email', 'Phone', 'Message']} button="Send on WhatsApp" /></section>;

const Blogs = () => <section className="wrap py-24"><Title label="Blogs" text="Travel stories." /><a className="btn" href="https://www.nvoyages.com/blog">Read the Nvoyages blog</a></section>;

const Legal = ({ title, items }: { title: string; items: string[] }) => <section className="wrap max-w-3xl! py-24"><h1 className="mb-8 text-5xl">{title}</h1><p className="label mb-8">Draft. Have it reviewed before launch.</p>{items.map(t => <p key={t} className="mb-4">{t}</p>)}</section>;

function Cursor() {
  const x = useMotionValue(-99), y = useMotionValue(-99);
  useEffect(() => { const m = (e: MouseEvent) => { x.set(e.clientX - 14); y.set(e.clientY - 14); }; addEventListener('mousemove', m); return () => removeEventListener('mousemove', m); }, [x, y]);
  return <motion.div aria-hidden style={{ x, y }} className="pointer-events-none fixed left-0 top-0 z-50 hidden h-7 w-7 rounded-full border border-white mix-blend-difference pointer-fine:block" />;
}

function App() {
  const location = useLocation();
  return <MotionConfig reducedMotion="user"><Loader /><Vines /><Cursor /><Header />
    <motion.main key={location.pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .6 }} className={location.pathname === '/' || location.pathname.startsWith('/stay/') ? '' : 'pt-20'}>
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/destinations" element={<Explore />} />
        <Route path="/stays/:place" element={<Stays />} />
        <Route path="/homes" element={<Homes />} />
        <Route path="/stay/:slug" element={<Detail />} />
        <Route path="/packages" element={<Packs />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy" element={<Legal title="Privacy Policy" items={['We collect the details you submit through our forms, such as your name, email and phone number.', 'We use them only to respond to your enquiry and send updates you have asked for.', `To access, correct or delete your information, email ${contact.email}.`]} />} />
        <Route path="/terms" element={<Legal title="Terms & Conditions" items={['Information on this website is general and may change without notice.', 'Images and property details are indicative and do not form part of any contract.', 'Website content may not be reused without written permission.']} />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </motion.main>
    <footer className="bg-ink py-16 text-sm text-white/70"><div className="wrap grid gap-10 md:grid-cols-4">
      <div><p className="font-serif text-3xl text-white">Nvoyages</p><p className="mt-3">Your perfect travel partner.</p></div>
      <div className="grid content-start gap-2">{nav.map(([to, t]) => <Link className="hover:text-white" key={to} to={to}>{t}</Link>)}</div>
      <div className="grid content-start gap-2"><a href="https://www.facebook.com/share/1NDxGuLxgR">Facebook</a><a href="https://www.instagram.com/nvoya.ges">Instagram</a></div>
      <div><p>{contact.email}</p><p>{contact.phone}</p></div>
    </div><div className="wrap mt-12 flex flex-wrap gap-6 border-t border-white/15 pt-6 text-xs"><span>© nvoyages.com</span><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms &amp; Conditions</Link></div></footer>
    <Wordmark />
  </MotionConfig>;
}

createRoot(document.getElementById('root')!).render(<HashRouter><App /></HashRouter>);
