import './contact.css';
import { CONTACT_EMAIL, LINKEDIN_URL } from './links';

interface ContactProps {
  invitation: string;
  promise: string;
}

export function Contact({ invitation, promise }: ContactProps) {
  return (
    <section id="contact" className="contact">
      <div className="band contact-inner">
        <h2>{invitation}</h2>
        <p className="promise">{promise}</p>
        <a className="mail" href={`mailto:${CONTACT_EMAIL}`}>
          {CONTACT_EMAIL}
        </a>
        <div className="person">
          <img src="/DE_LOGO.png" alt="" width="44" height="44" />
          <p>
            <strong>Eran Broder, MD</strong>
            <span>Autonomous agent architect</span>
          </p>
          <a className="linkedin" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
