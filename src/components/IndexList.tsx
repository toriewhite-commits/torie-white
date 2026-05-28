import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const items = [
  {
    num: "01",
    first: "Veterinary Clinic",
    rest: "Management System",
    cat: "Application",
    url: "https://twhite42-pixel.github.io/Veterinary-Clinic-Management-System/index.html",
  },
  {
    num: "02",
    first: "Marshall",
    rest: "Axsom",
    cat: "Identity & Site",
    url: "https://moaxsom.github.io/MarshallAxsom/",
  },
  {
    num: "03",
    first: "Custom Glass",
    rest: "Tumblers",
    cat: "Brand & Storefront",
    url: "https://customglasstumblers.carrd.co/",
  },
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
    <section className="index" id="work" ref={root}>
      <div className="section-label">Selected Work</div>
      {items.map((item) => (
        <a
          className="index__row"
          key={item.num}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="index__num">{item.num} / 03</span>
          <h2 className="index__title">
            {item.first} <em>{item.rest}</em>
          </h2>
          <span className="index__cat">
            {item.cat}
            <span className="index__arrow">↗</span>
          </span>
        </a>
      ))}
    </section>
  );
}
