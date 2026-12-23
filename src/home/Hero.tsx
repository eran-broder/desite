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
        <p className="lead">Claude Code and Codex, reading less on every session.</p>
        <p className="more">
          Most of what a coding agent reads is tool output, and much of it is noise. Lacodia trims it on every
          engineer's machine before the model sees it, with rules instead of a model, and measures what that kept.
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
