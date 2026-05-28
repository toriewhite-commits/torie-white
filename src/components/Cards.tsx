import { motion } from "framer-motion";
import type { MouseEvent } from "react";

const cards = [
  {
    num: "A.",
    title: "GSAP",
    copy: "Cinematic timelines, scroll-tethered choreography, and pinned sequences with frame-perfect control.",
  },
  {
    num: "B.",
    title: "Framer Motion",
    copy: "Microinteractions and transitions that breathe — declarative, expressive, and at home in React.",
  },
  {
    num: "C.",
    title: "Lenis",
    copy: "Silken inertia. The scroll itself becomes the first impression — every section glides into place.",
  },
  {
    num: "D.",
    title: "Three.js",
    copy: "WebGL scenes, particles, shaders. The web rendered in three dimensions, ambient and atmospheric.",
  },
];

export function Cards() {
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <section className="cards">
      <div className="section-label">Toolkit — In this study</div>
      <div className="cards__grid">
        {cards.map((card, i) => (
          <motion.div
            key={card.num}
            className="card"
            onMouseMove={onMove}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{
              duration: 0.8,
              delay: i * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{ y: -4 }}
          >
            <span className="card__num">{card.num}</span>
            <div className="card__body">
              <h3 className="card__title">{card.title}</h3>
              <p className="card__copy">{card.copy}</p>
            </div>
            <span className="card__glow" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
