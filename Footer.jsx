import { tel } from "./defaults";

export default function Footer({ s }) {
  const c = s.contact;
  return (
    <footer>
      <div className="brand"><img src="/logo.png" alt="Secret Stories Weddings" /><p>Wedding photography that keeps the real moments, for the people who lived them.</p></div>
      <div><h4>Explore</h4><a href="#home">Home</a><a href="#gallery">Gallery</a><a href="#about">About</a><a href="#contact">Contact</a></div>
      <div><h4>Services</h4><p>Weddings</p><p>Engagement</p><p>Pre-shoots</p></div>
      <div><h4>Get in touch</h4><a href={`mailto:${c.email}`}>{c.email}</a><a href={tel(c.phone)}>{c.phone}</a><p>{c.address}</p>{["instagram","facebook","whatsapp"].map(k => c[k]?.startsWith("https://") && <a key={k} href={c[k]} target="_blank" rel="noopener">{k[0].toUpperCase() + k.slice(1)}</a>)}</div>
      <div className="base"><small>© 2026 Secret Stories Weddings. All rights reserved.</small><small>Designed &amp; developed by <b>Methsara</b></small><button type="button" className="totop" onClick={e => e.target.closest(".view").scrollTo({top:0,behavior:"smooth"})}>Back to top ↑</button></div>
    </footer>
  );
}