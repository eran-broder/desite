import '../shared/theme.css';
import './home.css';
import { Contact } from '../shared/Contact';
import { Header } from '../shared/Header';
import { Branches } from './Branches';
import { Hero } from './Hero';
import { Pillars } from './Pillars';

export function Home() {
  return (
    <div className="home">
      <Header current="lacodia" />
      <main>
        <Hero />
        <Branches />
        <Pillars />
        <Contact />
      </main>
    </div>
  );
}
