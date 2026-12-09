interface Pillar {
  title: string;
  body: string;
}

const PILLARS: Pillar[] = [
  {
    title: 'Not an LLM proxy',
    body: "Your sessions keep talking to your models directly. Lacodia listens through Claude Code's own hooks and enriches each session from the side.",
  },
  {
    title: 'Inside your environment',
    body: 'It runs in your own cloud account, next to the models you already use, such as Amazon Bedrock. No prompt, no code and no metric leaves it.',
  },
  {
    title: 'No savings, no fee',
    body: 'We earn a share of what you save, and only of that. A dollar saved for you is the only way we earn one.',
  },
];

export function Pillars() {
  return (
    <section className="band pillars" id="lacodia">
      <h2>How Lacodia works with you</h2>
      <div className="pillar-list">
        {PILLARS.map((pillar) => (
          <article key={pillar.title}>
            <h3>{pillar.title}</h3>
            <p>{pillar.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
