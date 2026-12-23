import { Reveal } from '../shared/Reveal';

const PRINTED = `[[package]]
name = "aho-corasick"
version = "1.1.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c982642fa9e8606056828ee9a8505737230110bb1099153c79efe865c59d12ba"
dependencies = [
 "memchr",
]

[[package]]
name = "anyhow"
version = "1.0.104"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "330a5ed07fa54e4702c9d6c4174f74427fc0ef6e214bbd677ae50a5099946470"

[[package]]
name = "arbitrary"
version = "1.5.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3bc62ac97cc33321f50863d514c3bc38a453947a8f9e781137e47c7401020aed"
dependencies = [
 "derive_arbitrary",
]`;

const NEEDED = `aho-corasick 1.1.5
anyhow 1.0.104
arbitrary 1.5.0`;

const LEARNED_RULE = '^warning: in the working copy of .+ LF will be replaced by CRLF.*$';

export function Rules() {
  return (
    <Reveal className="rules">
      <h2 className="rise">A known output has a known shape</h2>
      <div className="shape">
        <figure className="rise">
          <figcaption>
            a lock file as the tool prints it
          </figcaption>
          <pre>{PRINTED}</pre>
          <b className="spent">{PRINTED.length} characters</b>
        </figure>
        <figure className="rise needed">
          <figcaption>as the model reads it</figcaption>
          <pre>{NEEDED}</pre>
          <b>{NEEDED.length} characters</b>
        </figure>
      </div>
      <div className="learned rise">
        <p>
          One git warning appeared <strong>4,899 times</strong> in a single month of sessions. AI mode proposed one rule for
          it. Deterministic mode runs it from then on.
        </p>
        <pre>{LEARNED_RULE}</pre>
      </div>
      <p className="note">Rules, not a model. Each rule is tried against past sessions before it ships, and every shortened output says how to get the original.</p>
    </Reveal>
  );
}
