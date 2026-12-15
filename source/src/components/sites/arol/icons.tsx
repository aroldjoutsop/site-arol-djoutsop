import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const base = (p: P) => ({ width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true, ...p });

export const Search = (p: P) => (<svg {...base(p)}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>);
export const Clock = (p: P) => (<svg {...base(p)}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>);
export const Close = (p: P) => (<svg {...base(p)}><path d="M18 6 6 18M6 6l12 12" /></svg>);
export const Plus = (p: P) => (<svg {...base(p)}><path d="M12 5v14M5 12h14" /></svg>);
export const ArrowUp = (p: P) => (<svg {...base(p)}><path d="M12 19V5M5 12l7-7 7 7" /></svg>);
export const ArrowRight = (p: P) => (<svg {...base(p)}><path d="M5 12h14M13 6l6 6-6 6" /></svg>);
export const External = (p: P) => (<svg {...base(p)}><path d="M14 4h6v6M20 4l-9 9M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5" /></svg>);
export const Mail = (p: P) => (<svg {...base(p)}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>);
export const Phone = (p: P) => (<svg {...base(p)}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>);
export const Pin = (p: P) => (<svg {...base(p)}><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z" /><circle cx="12" cy="9" r="2.5" /></svg>);
export const Award = (p: P) => (<svg {...base(p)}><circle cx="12" cy="9" r="6" /><path d="m8.5 14-1.5 7 5-3 5 3-1.5-7" /></svg>);
export const Book = (p: P) => (<svg {...base(p)}><path d="M4 5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2z" /><path d="M4 19V5M8 7h8" /></svg>);
export const Copy = (p: P) => (<svg {...base(p)}><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V5a1 1 0 0 1 1-1h10" /></svg>);
export const Tag = (p: P) => (<svg {...base(p)}><path d="M3 12V4h8l10 10-8 8z" /><circle cx="7.5" cy="8" r="1.4" /></svg>);
export const Star = ({ on, ...p }: P & { on?: boolean }) => (<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden {...p}><path fill={on ? "#f5b301" : "#d9d4d2"} d="m12 2.5 2.9 6 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.2 1.3-6.6-4.9-4.6 6.6-.8z" /></svg>);
export const XLogo = (p: P) => (<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden {...p}><path fill="currentColor" d="M17.8 3h3.1l-6.8 7.7 8 10.3h-6.3l-4.9-6.4L5.3 21H2.2l7.3-8.3L1.9 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z" /></svg>);
export const Check = (p: P) => (<svg {...base(p)}><path d="m5 12 5 5 9-10" /></svg>);

export const Sparkle = (p: P) => (
  <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden {...p}>
    <path fill="#f34115" d="M12 1.5c.6 4.9 2.6 7.6 7.5 8.2-4.9.6-6.9 3.3-7.5 8.2-.6-4.9-2.6-7.6-7.5-8.2 4.9-.6 6.9-3.3 7.5-8.2z" />
    <path fill="#206a35" d="M19.5 14.5c.3 2.3 1.2 3.5 3.5 3.8-2.3.3-3.2 1.5-3.5 3.8-.3-2.3-1.2-3.5-3.5-3.8 2.3-.3 3.2-1.5 3.5-3.8z" />
  </svg>
);

export const Dots = (p: P) => (
  <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden {...p}>
    <circle cx="6" cy="6" r="3" fill="currentColor" /><circle cx="18" cy="6" r="3" fill="currentColor" />
    <circle cx="6" cy="18" r="3" fill="currentColor" /><circle cx="18" cy="18" r="3" fill="#f34115" />
  </svg>
);

export const WhatsApp = (p: P) => (
  <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden {...p}>
    <path fill="currentColor" d="M16 3C8.8 3 3 8.7 3 15.8c0 2.5.7 4.9 2 7L3 29l6.4-2a13.2 13.2 0 0 0 6.6 1.7c7.2 0 13-5.7 13-12.8S23.2 3 16 3zm0 23.4c-2.1 0-4.1-.6-5.9-1.7l-.4-.2-3.8 1.2 1.2-3.7-.3-.4a10.4 10.4 0 0 1-1.6-5.6C5.2 10 10 5.3 16 5.3s10.8 4.7 10.8 10.5S22 26.4 16 26.4zm5.9-7.8c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2l-1 1.2c-.2.2-.4.2-.7.1a8.7 8.7 0 0 1-4.4-3.8c-.3-.6.3-.5 1-1.7.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.4c.2.2 2.4 3.6 5.8 5.1 2.2.9 3 1 4.1.8.7-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.1-.3-.2-.6-.4z" />
  </svg>
);

export const LinkedIn = (p: P) => (<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden {...p}><path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.2c0-1.2 0-2.9-1.8-2.9s-2 1.4-2 2.8V21h-4z" /></svg>);
export const GitHub = (p: P) => (<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden {...p}><path fill="currentColor" d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5a3.9 3.9 0 0 1 1-2.7c-.1-.3-.5-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .6 1.4.2 2.4.1 2.7a3.9 3.9 0 0 1 1 2.7c0 3.9-2.3 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2z" /></svg>);
export const Facebook = (p: P) => (<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden {...p}><path fill="currentColor" d="M14 8.5V6.8c0-.8.2-1.3 1.4-1.3H17V2.3c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2H7.5v3.6h2.8V21H14v-8.9h2.8l.4-3.6z" /></svg>);

// Icônes des pastilles "Domaines populaires" et des en-têtes de services
export function CatIcon({ id, size = 34 }: { id: string; size?: number }) {
  const s = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "#fff", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  switch (id) {
    case "web": return (<svg {...s}><rect x="3" y="4" width="18" height="14" rx="2" /><path d="M3 8h18M8 21h8M12 18v3" /><path d="m9.5 11.5-2 1.5 2 1.5M14.5 11.5l2 1.5-2 1.5" /></svg>);
    case "mobile": return (<svg {...s}><rect x="6.5" y="2.5" width="11" height="19" rx="2.5" /><path d="M10.5 18.5h3" /></svg>);
    case "vote": return (<svg {...s}><path d="M4 13h16v7H4z" /><path d="M8 13V5h8v8" /><path d="m10 9 1.5 1.5L14.5 7" /></svg>);
    case "vitrine": return (<svg {...s}><path d="M4 9.5 5.5 4h13L20 9.5" /><path d="M4 9.5a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0" /><path d="M5.5 12v8h13v-8M10 20v-4h4v4" /></svg>);
    case "seo": return (<svg {...s}><circle cx="10.5" cy="10.5" r="6.5" /><path d="m20 20-4.8-4.8M7.5 12l2-2 1.5 1.5L14 8.5" /></svg>);
    case "devops": return (<svg {...s}><path d="M7 18a4.5 4.5 0 0 1-.6-9A6 6 0 0 1 18 9.5a4 4 0 0 1-.5 8.5z" /><path d="M12 11v5M9.8 13.5 12 11l2.2 2.5" /></svg>);
    case "design": return (<svg {...s}><path d="M12 3a9 9 0 1 0 0 18c1.2 0 1.8-.8 1.8-1.8 0-1.2-.9-1.5-.9-2.6 0-1 .8-1.6 1.8-1.6H17a4 4 0 0 0 4-4C21 6.6 17 3 12 3z" /><circle cx="7.5" cy="11" r="1" /><circle cx="10" cy="7" r="1" /><circle cx="14.5" cy="7" r="1" /></svg>);
    case "ia": return (<svg {...s}><rect x="6" y="6" width="12" height="12" rx="2" /><path d="M9.5 9.5h5v5h-5zM9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3" /></svg>);
    case "cas": return (<svg {...s}><path d="M4 7h16v12H4z" /><path d="M9 7V5h6v2" /><path d="m8.5 13 2.5 2.5 4.5-5" /></svg>);
    default: return (<svg {...s}><path d="M3 12V4h8l10 10-8 8z" /><circle cx="7.5" cy="8" r="1.4" /></svg>);
  }
}
