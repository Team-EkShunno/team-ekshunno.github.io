import { BrainCircuit, Code2, Network, PenTool, ScanSearch } from 'lucide-react';

export default function Expertise() {
  return (
<section className="expertise section" data-section="" id="expertise">
<div className="wrap expertise-layout">
<div className="expertise-intro reveal"><div className="section-label"><span>03 / WHAT WE DO</span></div><h2>Ideas meet<br/><em>intelligence.</em></h2><p>From the first question to the final detail, we bring together the capabilities to build thoughtfully and make ideas useful.</p><div aria-hidden="true" className="orbit-small"><span>0</span><i>✳</i><span>1</span></div></div>
<div className="expertise-list">
<article className="expertise-item reveal"><div className="expertise-num">01</div><div className="expertise-icon"><BrainCircuit></BrainCircuit></div><div><h3>Artificial Intelligence &amp; Machine Learning</h3><p>Exploring intelligent models that turn data into useful insights.</p><div className="tags"><span>AI / ML</span><span>PREDICTIVE MODELS</span><span>DATA</span></div></div><span className="item-arrow">↗</span></article>
<article className="expertise-item reveal"><div className="expertise-num">02</div><div className="expertise-icon"><Code2></Code2></div><div><h3>Full-Stack Engineering</h3><p>Building connected digital experiences from interface to infrastructure.</p><div className="tags"><span>WEB</span><span>APPLICATIONS</span><span>INTEGRATION</span></div></div><span className="item-arrow">↗</span></article>
<article className="expertise-item reveal"><div className="expertise-num">03</div><div className="expertise-icon"><Network></Network></div><div><h3>Backend &amp; System Architecture</h3><p>Designing the foundations for reliable, maintainable systems.</p><div className="tags"><span>APIs</span><span>SYSTEM DESIGN</span><span>BACKEND</span></div></div><span className="item-arrow">↗</span></article>
<article className="expertise-item reveal"><div className="expertise-num">04</div><div className="expertise-icon"><PenTool></PenTool></div><div><h3>UI/UX &amp; Product Design</h3><p>Making complex technology feel intuitive, purposeful, and human.</p><div className="tags"><span>UX RESEARCH</span><span>UI DESIGN</span><span>PRODUCT</span></div></div><span className="item-arrow">↗</span></article>
<article className="expertise-item reveal"><div className="expertise-num">05</div><div className="expertise-icon"><ScanSearch></ScanSearch></div><div><h3>Domain Research &amp; Validation</h3><p>Grounding every idea in context, research, and real-world needs.</p><div className="tags"><span>RESEARCH</span><span>CONTEXT</span><span>VALIDATION</span></div></div><span className="item-arrow">↗</span></article>
</div>
</div>
</section>
  );
}
