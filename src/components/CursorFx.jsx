import { useEffect, useRef, useState } from "react";

// A soft light that trails the pointer, a ring that grows over links,
// and a small ripple on click. Mouse only, and off for reduced motion.
export default function CursorFx() {
  const glowRef = useRef(null);
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const [ripples, setRipples] = useState([]);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setOn(fine.matches && !calm.matches);
    sync();
    fine.addEventListener("change", sync);
    calm.addEventListener("change", sync);
    return () => {
      fine.removeEventListener("change", sync);
      calm.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (!on) return;

    const start = { x: window.innerWidth / 2, y: window.innerHeight * 0.35 };
    const glow = { ...start };
    const ring = { ...start };
    let pointerX = start.x;
    let pointerY = start.y;
    let frame = 0;
    let visible = false;
    let hover = false;

    function show() {
      if (visible) return;
      visible = true;
      [glowRef, ringRef, dotRef].forEach((ref) => {
        if (ref.current) ref.current.style.opacity = "1";
      });
    }

    function move(event) {
      pointerX = event.clientX;
      pointerY = event.clientY;
      show();
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0)`;
      }
      if (event.target instanceof Element) {
        const next = Boolean(
          event.target.closest("a, button, input, textarea, select, [role='button'], .id-card"),
        );
        if (next !== hover) {
          hover = next;
          ringRef.current?.classList.toggle("is-active", hover);
          glowRef.current?.classList.toggle("is-active", hover);
        }
      }
    }

    function leave() {
      visible = false;
      [glowRef, ringRef, dotRef].forEach((ref) => {
        if (ref.current) ref.current.style.opacity = "0";
      });
    }

    function down(event) {
      const id = `${Date.now()}-${Math.random()}`;
      setRipples((list) => [...list.slice(-4), { id, x: event.clientX, y: event.clientY }]);
      window.setTimeout(() => {
        setRipples((list) => list.filter((item) => item.id !== id));
      }, 720);
    }

    function tick() {
      glow.x += (pointerX - glow.x) * 0.08;
      glow.y += (pointerY - glow.y) * 0.08;
      ring.x += (pointerX - ring.x) * 0.22;
      ring.y += (pointerY - ring.y) * 0.22;
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${glow.x}px, ${glow.y}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0)`;
      }
      frame = window.requestAnimationFrame(tick);
    }

    show();
    frame = window.requestAnimationFrame(tick);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down, { passive: true });
    document.addEventListener("pointerleave", leave);
    window.addEventListener("blur", leave);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      document.removeEventListener("pointerleave", leave);
      window.removeEventListener("blur", leave);
    };
  }, [on]);

  if (!on) return null;

  return (
    <div className="fx-layer" aria-hidden="true">
      <div ref={glowRef} className="fx-glow" style={{ opacity: 0 }} />
      <div ref={ringRef} className="fx-ring" style={{ opacity: 0 }} />
      <div ref={dotRef} className="fx-dot" style={{ opacity: 0 }} />
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className="fx-ripple"
          style={{ transform: `translate3d(${ripple.x}px, ${ripple.y}px, 0)` }}
        />
      ))}
    </div>
  );
}
