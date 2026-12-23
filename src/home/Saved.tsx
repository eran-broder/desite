import type { CSSProperties } from 'react';
import { Reveal } from '../shared/Reveal';

const COINS = 100;
const SAVED = 19;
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
        <p className="verdict rise">of tool output never reached the model.</p>
        <p className="aside rise">No model was changed. Nobody changed how they work.</p>
        <p className="note">Measured live across 4,330 tool calls in a running installation.</p>
      </div>
      <div className="coins" role="img" aria-label={`${SAVED} of every ${COINS} tokens of tool output never read by the model`}>
        {COIN_NUMBERS.map((index) => (
          <Coin key={index} index={index} />
        ))}
      </div>
    </Reveal>
  );
}
