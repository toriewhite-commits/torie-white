import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const items = [
  { num: "01", first: "Silken", rest: "Drift", cat: "Scroll Choreography" },
  { num: "02", first: "Iridescent", rest: "Veil", cat: "Shader Study" },
  { num: "03", first: "The Quiet", rest: "Index", cat: "Editorial" },
  { num: "04", first: "After", rest: "Hours", cat: "Immersive Scene" },
  { num: "05", first: "Cardinal", rest: "& Bone", cat: "Identity System" },
];

export function IndexList() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const rows = gsap.utils.toArray<HTMLElement>(".index__row");
      rows.forEach((row) => {
        gsap.from(row, {
          y: 80,
          opacity: 0,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: row,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="index" ref={root}>
      <div className="section-label">Index — Selected Work</div>
      {items.map((item) => (
        <div className="index__row" key={item.num}>
          <span className="index__num">{item.num} / 05</span>
          <h2 className="index__title">
            {item.first} <em>{item.rest}</em>
          </h2>
          <span className="index__cat">{item.cat}</span>
        </div>
      ))}
    </section>
  );
}
