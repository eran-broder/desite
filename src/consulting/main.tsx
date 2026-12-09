import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Consulting } from './Consulting';

const root = createRoot(document.getElementById('root')!);
root.render(
  <StrictMode>
    <Consulting />
  </StrictMode>,
);
