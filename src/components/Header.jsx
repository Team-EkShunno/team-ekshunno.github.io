import { useEffect, useState } from 'react';
const links = [['home', 'Home'], ['about', 'About'], ['team', 'Our Team'], ['expertise', 'Expertise'], ['projects', 'Projects'], ['contact', 'Contact']];
export function Brand() { return <a className="brand" href="#home" aria-label="EkShunno home"><span className="brand-symbol"><span /></span><span>EkShunno<span className="brand-dot">.</span></span></a>; }
export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); }), { rootMargin: '-25% 0px -65% 0px', threshold: 0 });
    document.querySelectorAll('[data-section]').forEach(section => observer.observe(section));
    const onKey = event => { if (event.key === 'Escape') setOpen(false); };
    const onResize = () => { if (window.innerWidth > 767) setOpen(false); };
    document.addEventListener('keydown', onKey); window.addEventListener('resize', onResize);
    return () => { observer.disconnect(); document.removeEventListener('keydown', onKey); window.removeEventListener('resize', onResize); };
  }, []);
  return <header className="site-header" id="top"><div className="nav-shell"><Brand /><nav className={`main-nav${open ? ' open' : ''}`} id="main-nav" aria-label="Main navigation">{links.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className={`nav-link${active === id ? ' active' : ''}${id === 'contact' ? ' nav-contact' : ''}`}>{label}{id === 'contact' && <span>↗</span>}</a>)}</nav><a className="header-cta" href="#contact">LET'S TALK <span>↗</span></a><button className="menu-toggle" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-controls="main-nav" aria-expanded={open} onClick={() => setOpen(!open)}><span /><span /></button></div></header>;
}
