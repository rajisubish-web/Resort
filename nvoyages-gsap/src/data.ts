// @ts-ignore
import { homes, places as rawPlaces, packs as rawPacks } from './raw.js';
const site = 'https://www.nvoyages.com/assets/';
export const img = (id: string, w = 1800) => id.startsWith('http') ? id : `https://unsplash.com/photos/${id}/download?force=true&w=${w}`;
// Stock resort photos for the large hero areas only
export const pics = ['ee4plOwOaMA', 'wy_Bv6W-_Uk', 'dZbBlss3FyE', '6IiPdk67Hco'];
export type Project = { slug: string; name: string; place: string; area: string; type: string; image: string; text: string; price: number; rooms: number; guests: string; max: number };
export const projects: Project[] = (homes as any[]).map(h => ({ slug: String(h[0]), name: h[1], area: h[2], place: `${h[3]}, ${h[2]}`, type: ['Villa', 'Cottage', 'Resort', 'Homes', 'View'].find(t => h[1].includes(t)) ?? 'Stay', price: h[4], rooms: h[5], guests: h[6], max: h[7], text: h[8], image: `${site}holiday_homes/image_${h[9]}.jpg` }));
export const places: [string, string][] = (rawPlaces as any[]).map(([n, i]) => [n, i ? `${site}destinations/image_${i}.jpg` : '']);
export const packs = (rawPacks as any[]).map(([name, nights, price, i]) => ({ name: name as string, nights: nights as number, price: price as number, image: `${site}package/image_${i}.jpg` }));
export const inr = (n: number) => '₹' + n.toLocaleString('en-IN');
export const wa = (t: string) => 'https://wa.me/919633999032?text=' + encodeURIComponent(t);
export const contact = { email: 'info@nvoyages.com', phone: '+91 9633 999 032' };
// If a full-size upload is missing, use its thumbnail
addEventListener('error', e => { const el = e.target as HTMLImageElement; if (el.tagName === 'IMG' && el.src.includes('nvoyages.com/assets/') && !el.src.includes('/thumb/')) el.src = el.src.replace(/\/(image_)/, '/thumb/$1'); }, true);
