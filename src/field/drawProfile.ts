import { SIZE } from './layout';
import { CRIMSON, FONT, INK, MONEY } from './palette';
import type { Person } from './types';

const PAD = 16;
const CARD_HEIGHT = 104;
const LIFT = 52;
const STEERED_SHARE = 0.85;
const SOFT = '#9a9fae';

const dollars = (amount: number) => `$${Math.round(amount).toLocaleString('en-US')}`;

function spendLine(person: Person): string {
  const monthly = person.profile.monthly;
  if (!person.steered) return `${dollars(monthly)} a month on tokens`;
  return `${dollars(monthly * STEERED_SHARE)} a month, was ${dollars(monthly)}`;
}

function cardWidth(ctx: CanvasRenderingContext2D, lines: string[]): number {
  const widths = lines.map((line) => ctx.measureText(line).width);
  return Math.max(...widths) + PAD * 2;
}

function drawRing(ctx: CanvasRenderingContext2D, person: Person) {
  ctx.strokeStyle = CRIMSON;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(person.x, person.y + 4, 27, 0, Math.PI * 2);
  ctx.stroke();
}

function drawCard(ctx: CanvasRenderingContext2D, left: number, top: number, width: number) {
  ctx.fillStyle = 'rgba(10,10,13,0.96)';
  ctx.strokeStyle = CRIMSON;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(left, top, width, CARD_HEIGHT, 14);
  ctx.fill();
  ctx.stroke();
}

export function drawProfile(ctx: CanvasRenderingContext2D, person: Person) {
  const spend = spendLine(person);
  ctx.font = `600 21px ${FONT}`;
  const width = cardWidth(ctx, [person.profile.name, person.profile.role, spend]);
  const left = Math.min(SIZE.width - width - 4, Math.max(4, person.x - width / 2));
  const top = Math.max(4, person.y - LIFT - CARD_HEIGHT);
  drawRing(ctx, person);
  drawCard(ctx, left, top, width);
  ctx.textAlign = 'left';
  ctx.fillStyle = INK;
  ctx.fillText(person.profile.name, left + PAD, top + 33);
  ctx.font = `400 17px ${FONT}`;
  ctx.fillStyle = SOFT;
  ctx.fillText(person.profile.role, left + PAD, top + 58);
  ctx.font = `600 18px ${FONT}`;
  ctx.fillStyle = person.steered ? INK : MONEY;
  ctx.fillText(spend, left + PAD, top + 85);
}
