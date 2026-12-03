import { useState } from 'react';
import { contact } from '../data/team';

export function ProjectDisclosure() {
  const [open, setOpen] = useState(false);
  return <><button className="arrow-link disclosure-button" type="button" aria-expanded={open} aria-controls="project-details" onClick={() => setOpen(!open)}>{open ? 'CLOSE PROJECT DETAILS' : 'EXPLORE PROJECT'} <span>{open ? '−' : '↗'}</span></button><div className="project-more" id="project-details" hidden={!open}><p><strong>Exploratory concept.</strong> PredictRx-AI is presented as an exploration of AI-assisted predictive insights. Clinical validation and real-world deployment have not been established here.</p></div></>;
}
export function ContactButton() {
  const [showNote, setShowNote] = useState(false);
  return <><button className="button button-light contact-button" type="button" onClick={() => contact.email ? window.location.href = `mailto:${contact.email}` : setShowNote(true)}>Start a conversation <span>↗</span></button>{showNote && <p className="contact-placeholder">Contact details are coming soon.</p>}</>;
}
function Social({ name, url }) { return url ? <a className="placeholder-link" href={url} target="_blank" rel="noopener noreferrer">{name} ↗</a> : <span className="placeholder-link">{name} coming soon</span>; }
export function ContactLinks() {
  return <div className="contact-links"><div><span>EMAIL</span>{contact.email ? <a className="placeholder-link" href={`mailto:${contact.email}`}>{contact.email}</a> : <span className="placeholder-link">Email coming soon</span>}</div><div><span>FOLLOW OUR JOURNEY</span><Social name="LinkedIn" url={contact.linkedin} /><Social name="GitHub" url={contact.github} /></div><div><span>OUR PHILOSOPHY</span><strong>Building intelligent solutions<br />for a better tomorrow.</strong></div></div>;
}
