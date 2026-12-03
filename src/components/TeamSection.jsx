import TeamGrid from './TeamGrid.jsx';

export default function TeamSection() {
  return (
<section className="team section" data-section="" id="team">
<div className="wrap">
<div className="section-top reveal"><div className="section-label"><span>02 / THE PEOPLE</span></div><div className="section-top-note">THE MINDS BEHIND<br/>THE MISSION.</div></div>
<div className="section-heading-row reveal"><div><div className="kicker">THE COLLECTIVE</div><h2>Better, <em>together.</em></h2></div><p>Different disciplines. Shared ambition.<br/>Meet the people turning possibilities into progress.</p></div>
<TeamGrid></TeamGrid>
<div className="team-foot reveal"><span>THE POWER OF MANY PERSPECTIVES.</span><span>ONE SHARED PURPOSE <span className="blue-dot">✳</span></span></div>
</div>
</section>
  );
}
