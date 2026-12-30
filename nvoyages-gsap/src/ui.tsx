import { animate, motion, useInView, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { FormEvent, ReactNode, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { img, inr, wa, Project } from './data';

export const Fade = ({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) =>
  <motion.div className={className} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .8, delay }}>{children}</motion.div>;

export function Picture({ id, alt, className = '' }: { id: string; alt: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const calm = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], calm ? ['0%', '0%'] : ['-6%', '6%']);
  return <div ref={ref} className={'overflow-hidden bg-sand ' + className}>
    <motion.div className="h-full" initial={{ clipPath: 'inset(0 0 100% 0)' }} whileInView={{ clipPath: 'inset(0 0 0% 0)' }} viewport={{ once: true, amount: .01 }} transition={{ duration: 1.4, ease: [.76, 0, .24, 1] }}>
      <motion.img style={{ y }} loading="lazy" src={img(id, 1400)} alt={alt} className="h-full w-full scale-[1.14] object-cover transition-[scale] duration-700 group-hover:scale-[1.2]" />
    </motion.div></div>;
}

export function Count({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => { if (seen) return animate(0, to, { duration: 1.6, onUpdate: v => setN(Math.round(v)) }).stop; }, [seen, to]);
  return <span ref={ref}>{n}{suffix}</span>;
}

export const Card = ({ p }: { p: Project }) => <Fade className="h-full"><Link to={'/stay/' + p.slug} className="group flex h-full flex-col overflow-hidden rounded-xl bg-white text-ink shadow-sm transition-shadow hover:shadow-xl">
  <Picture id={p.image} alt={p.name} className="aspect-[3/2]" />
  <div className="flex flex-1 flex-col gap-2 p-5"><b className="text-sm font-semibold">From {inr(p.price)}</b><h3 className="text-2xl">{p.name}</h3><p className="text-sm">{p.place}</p>
    <p className="text-sm">{p.rooms} {p.rooms > 1 ? 'rooms' : 'room'}, {p.guests} guests</p><p className="text-sm text-stone">{p.text}</p>
    <span className="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-semibold">View details <ArrowUpRight size={14} /></span></div></Link></Fade>;

// Sends the details as a WhatsApp message
export function Form({ fields, button, subject = 'Enquiry' }: { fields: string[]; button: string; subject?: string }) {
  function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const lines = [...new FormData(e.currentTarget)].map(([k, v]) => `${k}: ${v}`);
    open(wa([subject, ...lines].join('\n')));
  }
  return <form onSubmit={send} className="grid gap-4">
    {fields.map(f => <label key={f} className="text-xs uppercase tracking-widest">{f}
      {f === 'Message' ? <textarea name={f} rows={3} /> : <input name={f} type={f === 'Email' ? 'email' : f === 'Date' ? 'date' : 'text'} required={f === 'Name' || f === 'Phone'} />}</label>)}
    <button className="btn justify-self-start">{button}</button></form>;
}
