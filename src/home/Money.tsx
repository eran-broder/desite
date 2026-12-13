import type { CSSProperties } from 'react';
import { Reveal } from '../shared/Reveal';

interface Slice {
  share: number;
  label: string;
}

interface Finding {
  cost: string;
  what: string;
  count: string;
}

const SLICES: Slice[] = [
  { share: 46, label: 'writing the cache' },
  { share: 29, label: 'reading the cache' },
  { share: 25, label: 'output tokens' },
];

const FINDINGS: Finding[] = [
  { cost: '$529', what: 'whole context written again after a pause', count: '153 times' },
  { cost: '$133', what: 'written again after a compaction', count: '127 times' },
  { cost: '$106', what: 'cache broken mid-session, with no pause at all', count: '80 times' },
  { cost: '$875', what: 're-reading contexts past 150,000 tokens', count: '89% of all cache reads' },
  { cost: '$255', what: 'command output, carried on every turn', count: '16,232 commands' },
];

function SliceBar({ slice }: { slice: Slice }) {
  const style = { '--share': slice.share } as CSSProperties;
  return (
    <div className="slice" style={style}>
      <i />
      <b>{slice.share}%</b>
      <span>{slice.label}</span>
    </div>
  );
}

function FindingRow({ finding }: { finding: Finding }) {
  return (
    <li className="rise">
      <b>{finding.cost}</b>
      <span>{finding.what}</span>
      <small>{finding.count}</small>
    </li>
  );
}

export function Money() {
  return (
    <Reveal className="money">
      <h2 className="rise">Where the money goes</h2>
      <div className="slices">
        {SLICES.map((slice) => (
          <SliceBar key={slice.label} slice={slice} />
        ))}
      </div>
      <h3 className="rise">What AI mode found in our own month</h3>
      <ul className="findings">
        {FINDINGS.map((finding) => (
          <FindingRow key={finding.cost} finding={finding} />
        ))}
      </ul>
      <p className="note">Measured on 30 days of our own Claude Code sessions, at list prices. These are findings, not savings.</p>
    </Reveal>
  );
}
