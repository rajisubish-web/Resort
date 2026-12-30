import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { img, pics, projects } from './data';
gsap.registerPlugin(ScrollTrigger);
const ok = '(prefers-reduced-motion: no-preference)';

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(ref);
    mm.add(ok, () => {
      gsap.timeline({ defaults: { ease: 'power4.out' } })
        .fromTo('.media', { clipPath: 'inset(18% 14% 18% 14%)', scale: 1.3 }, { clipPath: 'inset(0% 0% 0% 0%)', scale: 1.05, duration: 2 })
        .from('.word', { yPercent: 115, rotate: 4, duration: 1.2, stagger: .12 }, .5)
        .from('.after', { y: 30, autoAlpha: 0, stagger: .15 }, 1.2);
      // cinematic parallax as you scroll away
      const st = { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true };
      gsap.to('.drift', { yPercent: 18, ease: 'none', scrollTrigger: st });
      gsap.to('.copy', { y: -120, autoAlpha: 0, ease: 'none', scrollTrigger: st });
    });
    return () => mm.revert();
  }, []);
  return <section ref={ref} className="relative flex min-h-svh items-end overflow-hidden bg-ink text-white">
    <div className="drift absolute inset-0"><img className="media h-full w-full object-cover" src={img(pics[0], 2400)} alt="Resort pool" /></div>
    <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/25 to-black/30" />
    <div className="copy wrap relative pb-20">
      <p className="after mb-5 text-xs uppercase tracking-[.3em]">Nvoyages · Your Perfect Travel Partner</p>
      <h1 className="text-5xl md:text-8xl lg:text-9xl">{['Holiday Homes.', 'Lasting Memories.'].map(line => <span key={line} className="block">
        {line.split(' ').map(w => <span key={w} className="mr-[.22em] inline-block overflow-hidden pb-2 align-top"><span className="word inline-block">{w}</span></span>)}</span>)}</h1>
      <p className="after my-6 max-w-lg">Comfortable stays in Ooty, Wayanad and Coorg, and hand-picked tour packages for families, couples and groups.</p>
      <div className="after flex flex-wrap gap-3"><Link className="btn" to="/projects">Explore Stays</Link><Link className="btn" to="/packages">View Packages</Link></div>
    </div>
    <ArrowDown className="after absolute bottom-6 right-6 animate-bounce motion-reduce:animate-none" size={18} aria-hidden />
  </section>;
}

export function Showcase() {
  const ref = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(ref);
    // desktop: pin the section and scroll projects sideways
    mm.add(`(min-width: 900px) and ${ok}`, () => {
      const track = ref.current!.querySelector<HTMLElement>('.track')!;
      track.style.overflow = 'visible';
      const dist = () => track.scrollWidth - track.clientWidth;
      const slide = gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, invalidateOnRefresh: true } });
      gsap.utils.toArray<HTMLElement>('.shot').forEach(el => gsap.fromTo(el, { xPercent: -7 }, { xPercent: 7, ease: 'none', scrollTrigger: { trigger: el.parentElement, containerAnimation: slide, start: 'left right', end: 'right left', scrub: true } }));
      return () => { track.style.overflow = ''; };
    });
    mm.add(`(max-width: 899px) and ${ok}`, () => {
      gsap.utils.toArray<HTMLElement>('.panel').forEach(el => gsap.from(el, { clipPath: 'inset(20% 8% 20% 8%)', duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%' } }));
    });
    return () => mm.revert();
  }, []);
  return <section ref={ref} className="flex min-h-svh flex-col justify-center overflow-hidden bg-ink py-20 text-white">
    <div className="wrap mb-8"><p className="label mb-3">Featured stays</p><h2 className="text-4xl md:text-6xl">Stay somewhere memorable.</h2></div>
    <div className="track flex flex-col gap-6 px-[5%] min-[900px]:flex-row min-[900px]:overflow-x-auto">
      {projects.slice(0, 5).map((p, i) => <Link key={p.slug} to={'/projects/' + p.slug} className="panel group relative h-[65svh] shrink-0 overflow-hidden min-[900px]:w-[68vw]">
        <div className="shot absolute -inset-x-[9%] inset-y-0"><img className="h-full w-full object-cover grayscale-[35%] transition duration-1000 group-hover:scale-105 group-hover:grayscale-0 group-focus-visible:grayscale-0" src={img(p.image, 2000)} alt={p.name} /></div>
        <div className="absolute inset-0 bg-linear-to-t from-black/80 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-6 md:p-10">
          <p className="text-xs uppercase tracking-widest">0{i + 1} · {p.type} · {p.place}</p>
          <h3 className="mt-2 text-4xl md:text-7xl">{p.name}</h3>
          <span className="mt-4 inline-flex items-center gap-2 border-b border-white/40 pb-1 text-sm transition-all duration-500 group-hover:gap-5">View Stay <ArrowUpRight size={16} /></span>
        </div></Link>)}
    </div></section>;
}
