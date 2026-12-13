import { HUB, SIZE } from './layout';
import { drawParticle } from './drawParticles';
import { drawPerson } from './drawPeople';
import { drawProfile } from './drawProfile';
import type { Field } from './types';

function drawHub(ctx: CanvasRenderingContext2D, mark: HTMLImageElement, clock: number) {
  const pulse = 1 + 0.05 * Math.sin(clock * 2.2);
  const halo = ctx.createRadialGradient(HUB.x, HUB.y, 10, HUB.x, HUB.y, 140 * pulse);
  halo.addColorStop(0, 'rgba(220,20,60,0.34)');
  halo.addColorStop(1, 'rgba(220,20,60,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(HUB.x - 170, HUB.y - 170, 340, 340);
  if (!mark.complete || mark.naturalWidth === 0) return;
  const side = HUB.r * 2 * pulse;
  ctx.drawImage(mark, HUB.x - side / 2, HUB.y - side / 2, side, side);
}

export function draw(ctx: CanvasRenderingContext2D, field: Field, mark: HTMLImageElement) {
  ctx.clearRect(0, 0, SIZE.width, SIZE.height);
  drawHub(ctx, mark, field.clock);
  field.particles.forEach((particle) => drawParticle(ctx, particle));
  field.people.forEach((person) => drawPerson(ctx, person, field.clock));
  if (field.hovered) drawProfile(ctx, field.hovered);
}
