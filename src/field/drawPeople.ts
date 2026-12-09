import { sessionPlace } from './layout';
import { CRIMSON, IDLE_PERSON, IDLE_SESSION, INK } from './palette';
import type { Person } from './types';

const HIT_SECONDS = 0.9;

function dot(ctx: CanvasRenderingContext2D, x: number, y: number, radius: number) {
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
}

function drawHit(ctx: CanvasRenderingContext2D, person: Person, sinceHit: number) {
  const t = sinceHit / HIT_SECONDS;
  ctx.globalAlpha = 1 - t;
  ctx.strokeStyle = CRIMSON;
  ctx.lineWidth = 5 * (1 - t) + 1;
  ctx.beginPath();
  ctx.arc(person.x, person.y + 4, 16 + 40 * t, 0, Math.PI * 2);
  ctx.stroke();
  ctx.globalAlpha = 1;
}

function drawBody(ctx: CanvasRenderingContext2D, person: Person) {
  ctx.fillStyle = person.steered ? INK : IDLE_PERSON;
  dot(ctx, person.x, person.y - 6, 8);
  ctx.beginPath();
  ctx.arc(person.x, person.y + 20, 15, Math.PI, 0);
  ctx.fill();
}

function drawSessions(ctx: CanvasRenderingContext2D, person: Person) {
  person.sessions.forEach((session, index) => {
    const at = sessionPlace(person, index);
    ctx.fillStyle = session.on ? INK : IDLE_SESSION;
    dot(ctx, at.x, at.y, session.on ? 4 : 3);
  });
}

export function drawPerson(ctx: CanvasRenderingContext2D, person: Person, clock: number) {
  const sinceHit = person.hitAt === null ? HIT_SECONDS : clock - person.hitAt;
  if (sinceHit < HIT_SECONDS) drawHit(ctx, person, sinceHit);
  drawBody(ctx, person);
  drawSessions(ctx, person);
}
