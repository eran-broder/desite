import { useEffect, useRef, type ReactNode } from 'react';

const VISIBLE_SHARE = 0.2;

interface RevealProps {
  className: string;
  id?: string;
  children: ReactNode;
}

export function Reveal({ className, id, children }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        node.classList.add('seen');
        observer.disconnect();
      },
      { threshold: VISIBLE_SHARE },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return (
    <section ref={ref} id={id} className={`band reveal ${className}`}>
      {children}
    </section>
  );
}
