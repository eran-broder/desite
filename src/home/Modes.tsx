import { Reveal } from '../shared/Reveal';

export function Modes() {
  return (
    <Reveal className="modes" id="lacodia">
      <p className="claim rise">Not another settings file.</p>
      <h2 className="rise">A system that learns your sessions.</h2>
      <div className="mode-pair">
        <article className="mode ai rise">
          <h3>AI mode</h3>
          <p>Reads the sessions, at night.</p>
          <p>Proposes the rules. You approve them.</p>
        </article>
        <div className="mode-link rise" aria-hidden="true">
          <span>rules</span>
          <i />
        </div>
        <article className="mode deterministic rise">
          <h3>Deterministic mode</h3>
          <p>Runs on every machine, in milliseconds.</p>
          <p>No model. Same input, same output.</p>
        </article>
      </div>
      <p className="verdict rise">AI proposes the rules. You approve. Rules do the work.</p>
    </Reveal>
  );
}
