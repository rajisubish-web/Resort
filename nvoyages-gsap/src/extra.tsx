import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLayoutEffect, useRef } from 'react';
gsap.registerPlugin(ScrollTrigger);
const ok = '(prefers-reduced-motion: no-preference)';

function useMotion(build: (root: HTMLDivElement) => void) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(ref);
    mm.add(ok, () => build(ref.current!));
    return () => mm.revert();
  }, []);
  return ref;
}

// Opening counter, then the curtain lifts
export function Loader() {
  const ref = useMotion(root => {
    const n = { v: 0 }, out = root.querySelector('.num')!;
    gsap.set(root.firstChild, { display: 'grid' });
    gsap.timeline()
      .to(n, { v: 100, duration: 1.8, ease: 'power2.inOut', onUpdate: () => { out.textContent = String(Math.round(n.v)); } })
      .from('.tag', { yPercent: 110, duration: .8, ease: 'power3.out' }, .3)
      .to(root.firstChild, { yPercent: -100, duration: 1, ease: 'power4.inOut' }, '+=.2')
      .set(root.firstChild, { display: 'none' });
  });
  return <div ref={ref} aria-hidden><div className="fixed inset-0 z-[60] hidden place-content-center bg-[#22301f] text-center text-sand">
    <b className="num font-serif text-8xl font-normal">0</b><p className="mt-3 overflow-hidden"><span className="tag block text-xs uppercase tracking-[.35em]">Your perfect travel partner</span></p></div></div>;
}

const steps = [['Search', 'Filter stays by location, type, guests and price.'], ['Choose', 'Compare rooms and capacity.'], ['Enquire', 'Send your dates on WhatsApp.'], ['Stay', 'Arrive, relax and enjoy.']];
export function Process() {
  const ref = useMotion(() => {
    gsap.from('.line', { scaleY: 0, ease: 'none', scrollTrigger: { trigger: '.list', start: 'top 70%', end: 'bottom 60%', scrub: true } });
    gsap.utils.toArray<HTMLElement>('.step').forEach(el => gsap.from(el, { x: 80, autoAlpha: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 80%' } }));
  });
  return <div ref={ref} className="bg-sand py-24"><div className="wrap"><h2 className="mb-12 text-5xl">How your holiday begins</h2>
    <div className="list relative pl-10"><i className="line absolute left-0 top-0 h-full w-px origin-top bg-ink" />
      {steps.map(([t, d], i) => <div key={t} className="step grid gap-3 border-b border-ink/15 py-10 md:grid-cols-3"><span className="font-serif text-6xl text-stone">0{i + 1}</span><h3 className="text-4xl">{t}</h3><p className="text-stone">{d}</p></div>)}
    </div></div></div>;
}

// Vines drifting at different speeds, swaying gently
export function Vines() {
  const ref = useMotion(() => {
    gsap.utils.toArray<SVGElement>('.vine').forEach((v, i) => gsap.to(v, { y: -200 - i * 120, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 1 } }));
    gsap.to('.leaf', { rotation: '+=14', transformOrigin: '0% 50%', duration: 2.5, yoyo: true, repeat: -1, ease: 'sine.inOut', stagger: .2 });
  });
  return <div ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
    {[0, 1].map(s => <svg key={s} viewBox="0 0 60 600" className={'vine absolute hidden h-[90vh] w-14 text-[#6f8a5c] opacity-60 md:block ' + (s ? 'right-0 top-[60vh] -scale-x-100' : 'left-0 top-[20vh]')}>
      <path d="M5 600C35 480 0 380 22 270S2 100 18 0" fill="none" stroke="currentColor" strokeWidth="1.5" />
      {[40, 110, 180, 260, 340, 420, 500].map(y => <g key={y} transform={`translate(14 ${y})`}><path className="leaf" d="M0 0Q14-18 34-8Q22 12 0 0Z" fill="currentColor" /></g>)}
    </svg>)}
  </div>;
}

export function Wordmark() {
  const ref = useMotion(root => {
    const t = gsap.from(root.querySelectorAll('.ch'), { yPercent: 100, stagger: .06, duration: .8, ease: 'power3.out', paused: true });
    // plays fully once seen, even if the page height has changed
    new IntersectionObserver(([e], io) => { if (e.isIntersecting) { t.play(); io.disconnect(); } }, { threshold: .15 }).observe(root);
  });
  return <div ref={ref} aria-hidden className="overflow-hidden bg-ink pb-[3vw] text-center font-serif text-[16vw] leading-none text-sand">{[...'Nvoyages'].map((c, i) => <span key={i} className="ch inline-block">{c}</span>)}</div>;
}
