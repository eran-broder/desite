import { CONSULTING_URL } from '../shared/links';

export function Branches() {
  return (
    <section className="band branches" aria-label="What Digital Enzymes offers">
      <a className="branch product" href="#lacodia">
        <span className="kind">Our product</span>
        <strong>Lacodia</strong>
        <span>Lower the cost of every Claude Code and Codex session across your company.</span>
      </a>
      <a className="branch" href={CONSULTING_URL}>
        <span className="kind">Our consulting</span>
        <strong>Custom AI agents</strong>
        <span>Agent systems designed and built with your team. More than 3.5 years of it.</span>
      </a>
    </section>
  );
}
