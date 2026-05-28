import { motion } from "framer-motion";
import type { MouseEvent } from "react";

const cards = [
  {
    num: "A.",
    title: "Design",
    copy: "Visual systems, typography, layout, brand identity. Taste with structure behind it.",
  },
  {
    num: "B.",
    title: "Build",
    copy: "Front-end and full-stack — React, TypeScript, and the modern web platform end to end.",
  },
  {
    num: "C.",
    title: "Strategy",
    copy: "UX research, problem-framing, and information architecture. Asking the right questions first.",
  },
  {
    num: "D.",
    title: "Maker",
    copy: "Product, brand, packaging, the in-between work — running a small e-commerce label on the side.",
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
      <div className="section-label">Capabilities — What I do</div>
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
