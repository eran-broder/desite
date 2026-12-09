import { CONSULTING_URL, HOME_URL } from './links';

export type Page = 'lacodia' | 'consulting';

interface NavItem {
  page: Page;
  label: string;
  url: string;
}

const NAV: NavItem[] = [
  { page: 'lacodia', label: 'Lacodia', url: HOME_URL },
  { page: 'consulting', label: 'Consulting', url: CONSULTING_URL },
];

function NavLink({ item, current }: { item: NavItem; current: Page }) {
  const here = item.page === current;
  return (
    <a href={here ? '#top' : item.url} aria-current={here ? 'page' : undefined}>
      {item.label}
    </a>
  );
}

export function Header({ current }: { current: Page }) {
  return (
    <header className="top">
      <a className="company" href={HOME_URL}>
        <img src="/DE_LOGO.png" alt="" width="40" height="40" />
        Digital Enzymes
      </a>
      <nav aria-label="Main">
        {NAV.map((item) => (
          <NavLink key={item.page} item={item} current={current} />
        ))}
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}
