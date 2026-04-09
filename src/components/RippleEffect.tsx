import { useEffect, useRef } from 'react';

const RIPPLE_COUNT = 80;

interface Ripple {
  x: number;
  y: number;
  age: number;
  active: boolean;
}

export default function RippleEffect() {
  const containerRef = useRef<HTMLDivElement>(null);
  const ripplesRef = useRef<Ripple[]>(
    Array.from({ length: RIPPLE_COUNT }).map(() => ({ x: 0, y: 0, age: 0, active: false }))
  );
  const indexRef = useRef(0);
  const lastMousePos = useRef({ x: 0, y: 0 });
  const reqRef = useRef<number>(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const dx = e.clientX - lastMousePos.current.x;
      const dy = e.clientY - lastMousePos.current.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist > 25) {
        lastMousePos.current = { x: e.clientX, y: e.clientY };
        const idx = indexRef.current;
        ripplesRef.current[idx] = { x: e.clientX, y: e.clientY, age: 0, active: true };
        indexRef.current = (idx + 1) % RIPPLE_COUNT;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    const animate = () => {
      const elements = containerRef.current?.children;
      if (elements) {
        ripplesRef.current.forEach((ripple, i) => {
          const el = elements[i] as HTMLElement;
          if (ripple.active) {
            ripple.age += 0.012;
            if (ripple.age >= 1) {
              ripple.active = false;
              el.style.opacity = '0';
            } else {
              const size = 20 + ripple.age * 280;
              const opacity = Math.max(0, 1 - Math.pow(ripple.age, 1.2));
              el.style.transform = `translate(-50%, -50%) translate(${ripple.x}px, ${ripple.y}px)`;
              el.style.width = `${size}px`;
              el.style.height = `${size}px`;
              el.style.opacity = opacity.toString();
            }
          }
        });
      }
      reqRef.current = requestAnimationFrame(animate);
    };

    reqRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(reqRef.current);
    };
  }, []);

  return (
    <>
      <svg className="hidden">
        <defs>
          <filter id="liquid-trail">
            <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="30" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>
      <div ref={containerRef} className="absolute inset-0 w-full h-full pointer-events-none">
        {Array.from({ length: RIPPLE_COUNT }).map((_, i) => (
          <div
            key={i}
            className="absolute top-0 left-0 rounded-full opacity-0 pointer-events-none"
            style={{
              willChange: 'transform, opacity, width, height',
              backdropFilter: 'url(#liquid-trail) blur(1px)',
              boxShadow: 'inset 0 0 30px rgba(255,255,255,0.1), 0 0 15px rgba(147,197,253,0.15)',
            }}
          />
        ))}
      </div>
    </>
  );
}