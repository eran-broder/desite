import { useRef } from 'react';
import { SIZE } from './layout';
import { useField } from './useField';

const DESCRIPTION =
  'Animation: people each run several sessions that spend dollars. Lacodia sends guidance to each person, and their spending slows. Pointing at a person shows a made-up name, role and monthly token spend.';

export function FieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useField(canvasRef);
  return <canvas ref={canvasRef} className="field" width={SIZE.width} height={SIZE.height} role="img" aria-label={DESCRIPTION} />;
}
