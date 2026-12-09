import { CLIENTS, type Client } from './clientList';

function ClientLogo({ client }: { client: Client }) {
  return (
    <a href={client.url} target="_blank" rel="noopener noreferrer">
      <img src={client.logo} alt={client.showName ? '' : client.name} />
      {client.showName && <span>{client.name}</span>}
    </a>
  );
}

export function Clients() {
  return (
    <section className="band clients">
      <h2>Companies we have worked with</h2>
      <div className="client-list">
        {CLIENTS.map((client) => (
          <ClientLogo key={client.name} client={client} />
        ))}
      </div>
    </section>
  );
}
