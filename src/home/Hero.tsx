import { FieldCanvas } from '../field/FieldCanvas';

export function Hero() {
  return (
    <section className="band hero-lacodia" id="top">
      <div className="pitch">
        <p className="by">A product by Digital Enzymes</p>
        <h1>
          <img src="/lacodia-mark.png" alt="" />
          Lacodia
        </h1>
        <p className="lead">Every Claude Code session, steered to spend fewer tokens.</p>
        <p className="more">
          Not another settings file. Lacodia learns from your company's sessions, writes rules, and applies them on
          every machine with no model in the loop.
        </p>
        <a className="primary" href="#contact">
          Talk to us
        </a>
      </div>
      <figure className="scene">
        <FieldCanvas />
        <figcaption>Every dot is a live session buying tokens. Lacodia reaches them one by one. Point at anyone to meet them. Names and amounts are made up.</figcaption>
      </figure>
    </section>
  );
}
