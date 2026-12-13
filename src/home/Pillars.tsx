import { Reveal } from '../shared/Reveal';

interface Pillar {
  title: string;
  body: string;
}

const PILLARS: Pillar[] = [
  {
    title: 'Never in the path',
    body: "Your sessions keep talking to Claude directly. Lacodia works from the side, through Claude Code's own hooks.",
  },
  {
    title: 'Inside your environment',
    body: 'It runs in your own cloud, on Anthropic seats or Amazon Bedrock. No prompt, no code and no metric leaves it.',
  },
  {
    title: 'Measured, not claimed',
    body: 'A comparison group receives no changes. The saving is the difference, checked against your own bill.',
  },
  {
    title: 'No savings, no fee',
    body: 'We earn a share of what you save, and only of that.',
  },
];

export function Pillars() {
  return (
    <Reveal className="pillars">
      <h2 className="rise">How Lacodia works with you</h2>
      <div className="pillar-list">
        {PILLARS.map((pillar) => (
          <article key={pillar.title} className="rise">
            <h3>{pillar.title}</h3>
            <p>{pillar.body}</p>
          </article>
        ))}
      </div>
    </Reveal>
  );
}
