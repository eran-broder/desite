import type { CSSProperties } from 'react';
import { Reveal } from '../shared/Reveal';

const COINS = 100;
const SAVED = 15;
const COIN_NUMBERS = Array.from({ length: COINS }, (_, index) => index);

function Coin({ index }: { index: number }) {
  const style = { '--n': index } as CSSProperties;
  return <i className={index < SAVED ? 'cut' : undefined} style={style} />;
}

export function Saved() {
  return (
    <Reveal className="saved">
      <div>
        <b className="figure rise">{SAVED}%</b>
        <p className="verdict rise">of the month, with two rules.</p>
        <p className="aside rise">No model was changed. Nobody changed how they work.</p>
        <p className="note">A replay on our own sessions, not yet a customer deployment.</p>
      </div>
      <div className="coins" role="img" aria-label={`${SAVED} of every ${COINS} dollars no longer spent`}>
        {COIN_NUMBERS.map((index) => (
          <Coin key={index} index={index} />
        ))}
      </div>
    </Reveal>
  );
}
