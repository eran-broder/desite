export interface Point {
  x: number;
  y: number;
}

export interface Session {
  on: boolean;
  flipIn: number;
  spendIn: number;
}

export interface Profile {
  name: string;
  role: string;
  monthly: number;
}

export interface Person extends Point {
  profile: Profile;
  sessions: Session[];
  steered: boolean;
  called: boolean;
  hitAt: number | null;
}

export interface Dollar {
  kind: 'dollar';
  at: Point;
  drift: number;
  calm: boolean;
  age: number;
  life: number;
}

export interface Guide {
  kind: 'guide';
  from: Point;
  to: Point;
  bend: number;
  person: Person;
  age: number;
  life: number;
}

export type Particle = Dollar | Guide;

export interface Field {
  people: Person[];
  particles: Particle[];
  clock: number;
  hovered: Person | null;
}
