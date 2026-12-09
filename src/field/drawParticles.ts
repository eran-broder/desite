import { along } from './layout';
import { CRIMSON, FONT, MONEY } from './palette';
import type { Dollar, Guide, Particle } from './types';

const TRAIL_PIECES = 16;
const TRAIL_LENGTH = 0.34;
const GLOW_RADIUS = 18;

const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

function drawDollar(ctx: CanvasRenderingContext2D, dollar: Dollar) {
  const t = dollar.age / dollar.life;
  ctx.globalAlpha = Math.sin(Math.PI * t) * (dollar.calm ? 0.4 : 0.95);
  ctx.fillStyle = MONEY;
  ctx.font = `600 ${dollar.calm ? 13 : 17}px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.fillText('$', dollar.at.x + dollar.drift * t, dollar.at.y - 8 - 52 * t);
}

function drawTrail(ctx: CanvasRenderingContext2D, guide: Guide, head: number, fade: number) {
  ctx.strokeStyle = CRIMSON;
  ctx.lineCap = 'butt';
  for (let piece = 0; piece < TRAIL_PIECES; piece++) {
    const near = piece / TRAIL_PIECES;
    const far = (piece + 1) / TRAIL_PIECES;
    const from = along(guide.from, guide.to, guide.bend, Math.max(0, head - TRAIL_LENGTH * near));
    const to = along(guide.from, guide.to, guide.bend, Math.max(0, head - TRAIL_LENGTH * far));
    ctx.globalAlpha = fade * Math.pow(1 - near, 1.6);
    ctx.lineWidth = 1 + 6 * (1 - near);
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);
    ctx.stroke();
  }
}

function drawHead(ctx: CanvasRenderingContext2D, guide: Guide, head: number, fade: number) {
  const at = along(guide.from, guide.to, guide.bend, head);
  const glow = ctx.createRadialGradient(at.x, at.y, 0, at.x, at.y, GLOW_RADIUS);
  glow.addColorStop(0, 'rgba(255,255,255,1)');
  glow.addColorStop(0.25, 'rgba(255,214,220,0.95)');
  glow.addColorStop(0.55, 'rgba(220,20,60,0.45)');
  glow.addColorStop(1, 'rgba(220,20,60,0)');
  ctx.globalAlpha = fade;
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(at.x, at.y, GLOW_RADIUS, 0, Math.PI * 2);
  ctx.fill();
}

function drawGuide(ctx: CanvasRenderingContext2D, guide: Guide) {
  const t = guide.age / guide.life;
  const head = easeInOut(t);
  const fade = Math.min(1, 8 * t);
  ctx.globalCompositeOperation = 'lighter';
  drawTrail(ctx, guide, head, fade);
  drawHead(ctx, guide, head, fade);
  ctx.globalCompositeOperation = 'source-over';
}

export function drawParticle(ctx: CanvasRenderingContext2D, particle: Particle) {
  if (particle.kind === 'dollar') drawDollar(ctx, particle);
  else drawGuide(ctx, particle);
  ctx.globalAlpha = 1;
}
