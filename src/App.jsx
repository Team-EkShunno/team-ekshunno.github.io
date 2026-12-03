import { useEffect, useState } from 'react';
import Header, { Brand } from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import TeamSection from './components/TeamSection';
import Expertise from './components/Expertise';
import Projects from './components/Projects';
import Approach from './components/Approach';
import Contact from './components/Contact';

export default function App() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const timeout = setTimeout(() => setLoaded(true), 500);
    const items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) items.forEach(item => item.classList.add('visible'));
    else {
      const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), { threshold: 0.08 });
      items.forEach(item => observer.observe(item));
      return () => { clearTimeout(timeout); observer.disconnect(); };
    }
    return () => clearTimeout(timeout);
  }, []);
  return <><div className={`site-loader${loaded ? ' loaded' : ''}`} aria-hidden="true"><div className="loader-mark"><span>0</span><i /><span>1</span></div></div><a className="skip-link" href="#main">Skip to content</a><Header /><main id="main"><Hero /><About /><TeamSection /><Expertise /><Projects /><Approach /><Contact /></main><footer><div className="wrap footer-inner"><Brand /><p>EkShunno — Where 0 Becomes 1.</p><a href="#home">BACK TO TOP ↑</a></div></footer></>;
}
