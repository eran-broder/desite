import '../shared/theme.css';
import './home.css';
import './story.css';
import { Contact } from '../shared/Contact';
import { Header } from '../shared/Header';
import { Branches } from './Branches';
import { Hero } from './Hero';
import { Modes } from './Modes';
import { Money } from './Money';
import { Pillars } from './Pillars';
import { Rules } from './Rules';
import { Saved } from './Saved';

export function Home() {
  return (
    <div className="home">
      <Header current="lacodia" />
      <main>
        <Hero />
        <Branches />
        <Modes />
        <Money />
        <Rules />
        <Saved />
        <Pillars />
        <Contact invitation="Give us two weeks." promise="We will show you your number." />
      </main>
    </div>
  );
}
