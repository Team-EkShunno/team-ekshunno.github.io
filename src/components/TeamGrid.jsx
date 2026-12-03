import { useEffect, useRef, useState } from 'react';
import { teamMembers } from '../data/team';

function validUrl(value) {
  if (!value) return false;
  try { return ['http:', 'https:'].includes(new URL(value, window.location.href).protocol); } catch { return false; }
}
function Portrait({ member }) {
  return member.photo && validUrl(member.photo)
    ? <img className="member-photo" src={member.photo} alt={member.name} loading="lazy" />
    : <div className="placeholder-portrait" aria-hidden="true" />;
}
function SocialLinks({ member }) {
  return [['LinkedIn', member.linkedin], ['GitHub', member.github], ['Portfolio', member.portfolio]].map(([label, url]) =>
    validUrl(url) ? <a key={label} href={url} target="_blank" rel="noopener noreferrer">{label} ↗</a> : <span key={label}>{label} · coming soon</span>
  );
}
function ProfileDialog({ member, onClose, triggerRef }) {
  const dialogRef = useRef(null);
  useEffect(() => {
    const dialog = dialogRef.current;
    if (member && !dialog.open) { dialog.showModal(); dialog.querySelector('.dialog-close')?.focus(); }
  }, [member]);
  function handleClose() { onClose(); triggerRef.current?.focus(); }
  return <dialog className="profile-dialog" ref={dialogRef} aria-labelledby="modal-name" onClose={handleClose} onClick={event => { if (event.target === dialogRef.current) dialogRef.current.close(); }}>
    <div className="dialog-inner"><button type="button" className="dialog-close" aria-label="Close profile" onClick={() => dialogRef.current.close()}>×</button>
      {member && <div id="modal-content"><div className="modal-head"><div className="member-image modal-photo"><Portrait member={member} /></div><div><div className="member-role">{member.position}</div><h2 id="modal-name">{member.name}</h2><p>{member.role}</p></div></div>
        <div className="modal-section"><h3>ABOUT</h3><p>{member.bio || 'Biography coming soon.'}</p></div>
        <div className="modal-section"><h3>AREA OF RESPONSIBILITY</h3><p>{member.responsibility}</p></div>
        <div className="modal-section"><h3>SKILLS &amp; EXPERTISE</h3><div className="tags">{member.skills.map(skill => <span key={skill}>{skill}</span>)}</div></div>
        <div className="modal-section"><h3>CONNECT</h3><div className="modal-socials"><SocialLinks member={member} /></div></div>
      </div>}
    </div>
  </dialog>;
}
export default function TeamGrid() {
  const [selected, setSelected] = useState(null);
  const triggerRef = useRef(null);
  return <><div className="team-grid" id="team-grid" aria-label="Team members">
    {teamMembers.map((member, index) => <article className="member-card reveal" key={member.name}>
      <button className="member-card-button" type="button" aria-label={`View ${member.name}'s profile`} onClick={event => { triggerRef.current = event.currentTarget; setSelected(member); }}>
        <div className="member-image"><Portrait member={member} /><span className="member-counter">{String(index + 1).padStart(2, '0')} / 05</span>{member.position === 'Team Lead' && <span className="member-lead">TEAM LEAD</span>}{!member.photo && <span className="photo-note">PHOTO PLACEHOLDER</span>}</div>
        <div className="member-info"><div className="member-role">{member.position} / {member.role}</div><h3>{member.name}</h3><p className="member-bio">{member.bio || 'Biography coming soon.'}</p><div className="member-skills">{member.skills.slice(0, 2).map(skill => <span key={skill}>{skill}</span>)}</div><div className="member-bottom"><span>View profile &amp; responsibilities</span><span aria-hidden="true">↗</span></div></div>
      </button><div className="member-socials"><SocialLinks member={member} /></div>
    </article>)}
  </div><ProfileDialog member={selected} onClose={() => setSelected(null)} triggerRef={triggerRef} /></>;
}
