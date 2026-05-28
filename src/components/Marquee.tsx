import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const words = ["Designer", "Developer", "Maker", "Brand", "Code", "Craft", "Curious"];

export function Marquee() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const tween = gsap.to(track, {
      xPercent: -50,
      duration: 32,
      ease: "none",
      repeat: -1,
    });
    return () => {
      tween.kill();
    };
  }, []);

  const series = [...words, ...words];

  return (
    <div className="marquee">
      <div className="marquee__track" ref={trackRef}>
        {series.map((w, i) => (
          <span className="marquee__group" key={i}>
            <span className="marquee__item">{w}</span>
            <span className="marquee__dot" />
          </span>
        ))}
      </div>
    </div>
  );
}
