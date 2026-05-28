import { useEffect, useRef } from "react";

export function Portrait() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const progress = 1 - rect.top / window.innerHeight;
        const y = Math.max(-20, Math.min(20, progress * 18));
        el.style.transform = `translate3d(0, ${y}px, 0)`;
        raf = 0;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="portrait" ref={ref}>
      <img
        className="portrait__img"
        src={`${import.meta.env.BASE_URL}headshot.jpg`}
        alt="Portrait of Torie White"
        loading="eager"
      />
      <div className="portrait__overlay" />
      <div className="portrait__caption">Torie White · 2026</div>
    </div>
  );
}
