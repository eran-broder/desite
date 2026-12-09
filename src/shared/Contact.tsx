import './contact.css';
import { CONTACT_EMAIL, LINKEDIN_URL } from './links';

const MAIL_ICON_PATH =
  'M20,8L12,13L4,8V6L12,11L20,6M20,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6C22,4.89 21.1,4 20,4Z';

export function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="contact-content">
        <h2>Eran Broder, MD</h2>
        <p className="title">Autonomous Agent Architect</p>
        <div className="contact-links">
          <a href={`mailto:${CONTACT_EMAIL}`}>
            <svg className="contact-icon" viewBox="0 0 24 24" fill="currentColor">
              <path d={MAIL_ICON_PATH} />
            </svg>
            {CONTACT_EMAIL}
          </a>
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
            <img src="/linkedin.png" alt="" className="contact-icon" />
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
