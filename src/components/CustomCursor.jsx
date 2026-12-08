import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export function CustomCursor() {
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState('default');

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) {
      setEnabled(false);
      return;
    }
    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    gsap.set([ring, dot], { xPercent: -50, yPercent: -50 });

    const xToRing = gsap.quickTo(ring, 'x', { duration: 0.32, ease: 'power3.out' });
    const yToRing = gsap.quickTo(ring, 'y', { duration: 0.32, ease: 'power3.out' });
    const xToDot = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power2.out' });
    const yToDot = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power2.out' });

    const lastPos = { x: 0, y: 0 };

    const resolveMode = (target) => {
      if (!(target instanceof Element)) return 'default';
      if (target.closest('a, button, [role="button"], input, select, textarea')) {
        return 'pointer';
      }
      const customEl = target.closest('[data-cursor]');
      if (customEl) {
        const val = customEl.getAttribute('data-cursor');
        if (val === 'default') return 'default';
        if (val === 'view' || val === 'drag' || val === 'explore' || val === 'pointer') {
          return val;
        }
      }
      return 'default';
    };

    const onMouseMove = (e) => {
      lastPos.x = e.clientX;
      lastPos.y = e.clientY;
      setVisible(true);
      xToRing(e.clientX);
      yToRing(e.clientY);
      xToDot(e.clientX);
      yToDot(e.clientY);
      setMode(resolveMode(e.target));
    };

    const onClick = () => {
      requestAnimationFrame(() => {
        const topEl = document.elementFromPoint(lastPos.x, lastPos.y);
        setMode(resolveMode(topEl));
      });
    };

    const onMouseLeave = () => setVisible(false);
    const onMouseEnter = () => setVisible(true);

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('click', onClick, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('click', onClick);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
    };
  }, [enabled]);

  if (!enabled) return null;

  const isBadge = mode === 'view' || mode === 'drag' || mode === 'explore';
  const badgeLabel = mode === 'view' ? 'View' : mode === 'drag' ? 'Drag' : 'Explore';

  return (
    <>
      {/* Outer tracking ring / contextual editorial badge */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[9999] flex items-center justify-center rounded-full transition-[width,height,background-color,border-color,opacity,transform] duration-200 ease-out will-change-transform ${
          !visible ? 'opacity-0' : 'opacity-100'
        } ${
          isBadge
            ? 'h-16 w-16 bg-[#05122B]/92 text-white border border-white/20 shadow-lg backdrop-blur-sm'
            : mode === 'pointer'
              ? 'h-11 w-11 bg-[#0E5AF2]/12 border border-[#0E5AF2]/55'
              : 'h-7 w-7 border border-[#183574]/45 bg-transparent'
        }`}
      >
        {isBadge && (
          <span className="font-display text-[11px] font-semibold tracking-wide text-white">
            {badgeLabel}
          </span>
        )}
      </div>

      {/* Inner precision pointer dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[9999] h-1.5 w-1.5 rounded-full bg-[#0E5AF2] transition-opacity duration-150 will-change-transform ${
          !visible || isBadge ? 'opacity-0' : 'opacity-100'
        }`}
      />
    </>
  );
}
