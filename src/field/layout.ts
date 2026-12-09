import type { Person, Point } from './types';

export const SIZE = { width: 790, height: 520 };
export const HUB = { x: 156, y: 268, r: 50 };
export const GRID = { cols: 6, rows: 4, left: 330, top: 108, stepX: 82, stepY: 112 };
export const SESSIONS_PER_PERSON = 4;

export const sessionPlace = (person: Point, index: number): Point => ({
  x: person.x - 21 + index * 14,
  y: person.y - 30,
});

export const headOf = (person: Person): Point => ({ x: person.x, y: person.y - 30 });

export function hubRimToward(target: Point): Point {
  const angle = Math.atan2(target.y - HUB.y, target.x - HUB.x);
  return { x: HUB.x + Math.cos(angle) * HUB.r, y: HUB.y + Math.sin(angle) * HUB.r };
}

export function along(from: Point, to: Point, bend: number, t: number): Point {
  const midX = (from.x + to.x) / 2;
  const midY = (from.y + to.y) / 2 - bend;
  const rest = 1 - t;
  return {
    x: rest * rest * from.x + 2 * rest * t * midX + t * t * to.x,
    y: rest * rest * from.y + 2 * rest * t * midY + t * t * to.y,
  };
}
