import '../shared/theme.css';
import './consulting.css';
import { Contact } from '../shared/Contact';
import { Header } from '../shared/Header';
import { HOME_URL } from '../shared/links';
import { Clients } from './Clients';

function Hero() {
  return (
    <section className="band hero-consulting" id="top">
      <div className="pitch">
        <p className="by">Consulting by Digital Enzymes</p>
        <h1>Custom AI agents</h1>
        <p className="lead">Agent systems designed and built with your team.</p>
        <p className="more">
          More than 3.5 years of building autonomous agents for product companies, from the first prototype to
          production.
        </p>
        <a className="primary" href="#contact">
          Get in touch
        </a>
      </div>
      <picture className="emblem">
        <source media="(prefers-reduced-motion: reduce)" srcSet="/DE_LOGO.png" />
        <img src="/DE_LOGO.gif" alt="" width="640" height="640" />
      </picture>
    </section>
  );
}

function ProductDoor() {
  return (
    <section className="band door">
      <a href={HOME_URL}>
        <span className="kind">Our product</span>
        <strong>
          <img src="/lacodia-mark.png" alt="" />
          Lacodia
        </strong>
        <span>Every Claude Code session, steered to spend fewer tokens.</span>
      </a>
    </section>
  );
}

export function Consulting() {
  return (
    <div className="consulting">
      <Header current="consulting" />
      <main>
        <Hero />
        <Clients />
        <ProductDoor />
        <Contact invitation="Let's build it together." promise="Tell us what you want your agents to do." />
      </main>
    </div>
  );
}
