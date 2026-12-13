import { SIZE } from './layout';
import type { Field, Person, Point } from './types';

const REACH = 36;

function toFieldPoint(canvas: HTMLCanvasElement, event: PointerEvent): Point {
  const box = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - box.left) / box.width) * SIZE.width,
    y: ((event.clientY - box.top) / box.height) * SIZE.height,
  };
}

const distance = (person: Person, point: Point) => Math.hypot(person.x - point.x, person.y + 4 - point.y);

function personNear(field: Field, point: Point): Person | null {
  const nearest = field.people.reduce((best, person) => (distance(person, point) < distance(best, point) ? person : best));
  return distance(nearest, point) <= REACH ? nearest : null;
}

export function watchPointer(canvas: HTMLCanvasElement, field: Field, onChange: () => void): () => void {
  const point = (event: PointerEvent) => {
    const at = toFieldPoint(canvas, event);
    field.hovered = personNear(field, at);
    canvas.style.cursor = field.hovered ? 'pointer' : 'default';
    onChange();
  };
  const leave = () => {
    field.hovered = null;
    canvas.style.cursor = 'default';
    onChange();
  };
  canvas.addEventListener('pointermove', point);
  canvas.addEventListener('pointerdown', point);
  canvas.addEventListener('pointerleave', leave);
  return () => {
    canvas.removeEventListener('pointermove', point);
    canvas.removeEventListener('pointerdown', point);
    canvas.removeEventListener('pointerleave', leave);
  };
}
