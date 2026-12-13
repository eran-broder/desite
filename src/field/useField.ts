import { useEffect, type RefObject } from 'react';
import { draw } from './draw';
import { watchPointer } from './hover';
import { SIZE } from './layout';
import { createField, step } from './simulate';
import type { Field } from './types';

const MAX_FRAME_SECONDS = 0.05;
const STILL_FRAME_SECONDS = 14;
const STILL_STEP_SECONDS = 1 / 30;

function prepare(canvas: HTMLCanvasElement): CanvasRenderingContext2D {
  const ratio = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = SIZE.width * ratio;
  canvas.height = SIZE.height * ratio;
  const ctx = canvas.getContext('2d')!;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  return ctx;
}

function loadMark(onReady: () => void): HTMLImageElement {
  const mark = new Image();
  mark.onload = onReady;
  mark.src = '/lacodia-mark.png';
  return mark;
}

function fastForward(field: Field) {
  for (let elapsed = 0; elapsed < STILL_FRAME_SECONDS; elapsed += STILL_STEP_SECONDS) step(field, STILL_STEP_SECONDS);
}

function animate(ctx: CanvasRenderingContext2D, field: Field, mark: HTMLImageElement): () => void {
  let last = performance.now();
  let handle = 0;
  const frame = (now: number) => {
    const dt = Math.min(MAX_FRAME_SECONDS, (now - last) / 1000);
    last = now;
    step(field, dt);
    draw(ctx, field, mark);
    handle = requestAnimationFrame(frame);
  };
  handle = requestAnimationFrame(frame);
  return () => cancelAnimationFrame(handle);
}

export function useField(canvasRef: RefObject<HTMLCanvasElement | null>) {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = prepare(canvas);
    const field = createField();
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mark = loadMark(() => draw(ctx, field, mark));
    const redraw = () => draw(ctx, field, mark);
    const unwatch = watchPointer(canvas, field, still ? redraw : () => undefined);
    if (still) {
      fastForward(field);
      redraw();
      return unwatch;
    }
    const stop = animate(ctx, field, mark);
    return () => {
      stop();
      unwatch();
    };
  }, [canvasRef]);
}
