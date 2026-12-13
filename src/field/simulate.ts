import { GRID, SESSIONS_PER_PERSON, headOf, hubRimToward, sessionPlace } from './layout';
import { PROFILES } from './profiles';
import type { Field, Guide, Person, Session } from './types';

const STEER_AFTER_SECONDS = 3;
const FIRST_GUIDES_PER_SECOND = 3;
const REPEAT_GUIDES_PER_SECOND = 2.5;
const GUIDE_SECONDS = 1.5;
const STEERED_SPEND_RATE = 0.5;

const between = (low: number, high: number) => low + Math.random() * (high - low);

const newSession = (): Session => ({ on: Math.random() < 0.62, flipIn: between(3, 10), spendIn: between(0, 1.2) });

function newPerson(cell: number): Person {
  const col = cell % GRID.cols;
  const row = Math.floor(cell / GRID.cols);
  const sessions = Array.from({ length: SESSIONS_PER_PERSON }, newSession);
  const x = GRID.left + col * GRID.stepX + (row % 2) * 18;
  const y = GRID.top + row * GRID.stepY;
  return { x, y, profile: PROFILES[cell % PROFILES.length], sessions, steered: false, called: false, hitAt: null };
}

export function createField(): Field {
  const cells = Array.from({ length: GRID.cols * GRID.rows }, (_, index) => index);
  const people = cells.map(newPerson);
  return { people, particles: [], clock: 0, hovered: null };
}

function flip(session: Session, dt: number) {
  session.flipIn -= dt;
  if (session.flipIn > 0) return;
  session.on = Math.random() < 0.62;
  session.flipIn = between(3, 10);
}

function spend(field: Field, person: Person, session: Session, index: number, dt: number) {
  const rate = person.steered ? STEERED_SPEND_RATE : 1;
  session.spendIn -= dt * rate;
  if (session.spendIn > 0) return;
  session.spendIn = between(0.5, 1.4);
  const at = sessionPlace(person, index);
  field.particles.push({ kind: 'dollar', at, drift: between(-9, 9), calm: person.steered, age: 0, life: between(1.2, 1.8) });
}

function stepPerson(field: Field, person: Person, dt: number) {
  person.sessions.forEach((session, index) => {
    flip(session, dt);
    if (session.on) spend(field, person, session, index, dt);
  });
}

function sendGuide(field: Field, dt: number) {
  if (field.clock < STEER_AFTER_SECONDS) return;
  const waiting = field.people.filter((person) => !person.called);
  const pool = waiting.length > 0 ? waiting : field.people;
  const perSecond = waiting.length > 0 ? FIRST_GUIDES_PER_SECOND : REPEAT_GUIDES_PER_SECOND;
  if (Math.random() > perSecond * dt) return;
  const person = pool[Math.floor(Math.random() * pool.length)];
  const to = headOf(person);
  person.called = true;
  field.particles.push({ kind: 'guide', from: hubRimToward(to), to, bend: between(-55, 55), person, age: 0, life: GUIDE_SECONDS });
}

function land(field: Field, guide: Guide) {
  guide.person.steered = true;
  guide.person.hitAt = field.clock;
}

function ageParticles(field: Field, dt: number) {
  field.particles.forEach((particle) => {
    particle.age += dt;
  });
  const landed = field.particles.filter((particle) => particle.kind === 'guide' && particle.age >= particle.life);
  landed.forEach((particle) => land(field, particle as Guide));
  field.particles = field.particles.filter((particle) => particle.age < particle.life);
}

export function step(field: Field, dt: number) {
  field.clock += dt;
  field.people.forEach((person) => stepPerson(field, person, dt));
  sendGuide(field, dt);
  ageParticles(field, dt);
}
