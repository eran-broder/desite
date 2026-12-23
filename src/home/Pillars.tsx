import { Reveal } from '../shared/Reveal';

interface Pillar {
  title: string;
  body: string;
}

const PILLARS: Pillar[] = [
  {
    title: 'Never in the path',
    body: "Your sessions keep talking to the model directly. Lacodia works from the side, through the agents' own hooks. If it stops, the agent works exactly as before.",
  },
  {
    title: 'Inside your environment',
    body: 'One container in your own cloud holds the rules and the measurements. Every machine talks only to it. Nothing is sent to us.',
  },
  {
    title: 'One command per machine',
    body: 'An invitation and one install command enrol a machine and add the hooks. Removing it is one command too.',
  },
  {
    title: 'Measured before it changes anything',
    body: 'Every machine starts in record only: Lacodia measures what it would keep and changes nothing. You switch it on when your own numbers say so.',
  },
  {
    title: 'Always a way back',
    body: 'Every rule can be read, tuned or switched off. An engineer can pause Lacodia on their machine at any time.',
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
