import { ContactButton, ContactLinks } from './Interactive.jsx';

export default function Contact() {
  return (
<section className="contact section" data-section="" id="contact"><div className="wrap"><div className="section-top reveal"><div className="section-label"><span>06 / GET IN TOUCH</span></div><div className="section-top-note">GOOD IDEAS START<br/>WITH A CONVERSATION.</div></div><div className="contact-main reveal"><div><div className="kicker"><span className="status-dot"></span> OPEN TO MEANINGFUL COLLABORATION</div><h2>Let's build<br/>something <em>meaningful.</em></h2><p>Have an idea, a challenge, or a question worth exploring?<br/>We'd love to hear about it.</p><ContactButton></ContactButton></div><div aria-hidden="true" className="contact-symbol"><span>0</span><i>→</i><span>1</span></div></div><ContactLinks></ContactLinks></div></section>
  );
}
