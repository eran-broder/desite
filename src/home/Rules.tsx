import { Reveal } from '../shared/Reveal';

const PRINTED = `On branch main
Your branch is up to date with 'origin/main'.

Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes)
        modified:   src/api/routes.py
        modified:   src/api/auth.py

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        notes.txt

no changes added to commit (use "git add" and/or "git commit -a")`;

const NEEDED = `main = origin/main
M src/api/routes.py
M src/api/auth.py
? notes.txt`;

const LEARNED_RULE = '^warning: in the working copy of .+ LF will be replaced by CRLF.*$';

export function Rules() {
  return (
    <Reveal className="rules">
      <h2 className="rise">A known tool has a known shape</h2>
      <div className="shape">
        <figure className="rise">
          <figcaption>
            <code>git status</code> as the tool prints it
          </figcaption>
          <pre>{PRINTED}</pre>
          <b className="spent">{PRINTED.length} characters</b>
        </figure>
        <figure className="rise needed">
          <figcaption>as the model needs it</figcaption>
          <pre>{NEEDED}</pre>
          <b>{NEEDED.length} characters</b>
        </figure>
      </div>
      <div className="learned rise">
        <p>
          One git warning appeared <strong>4,899 times</strong> in our month. AI mode wrote one rule for it. Deterministic mode
          runs it from then on.
        </p>
        <pre>{LEARNED_RULE}</pre>
      </div>
      <p className="note">Rules, not a model. Each rule is replayed against past sessions before it ships.</p>
    </Reveal>
  );
}
