import { motion } from "framer-motion";

const EMAIL = "hello@toriewhite.studio";
const SOCIALS: { label: string; url: string }[] = [
  { label: "Instagram ↗", url: "https://instagram.com/toriewhitedesigns" },
  { label: "GitHub ↗", url: "https://github.com/twhite42-pixel" },
  { label: "LinkedIn ↗", url: "https://www.linkedin.com/in/torie-white" },
];

export function Contact() {
  return (
    <section className="contact" id="contact">
      <div>
        <div className="section-label">Contact</div>
        <motion.a
          className="contact__email"
          href={`mailto:${EMAIL}`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          {EMAIL}
        </motion.a>
      </div>
      <div className="contact__socials">
        {SOCIALS.map((s) => (
          <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer">
            {s.label}
          </a>
        ))}
      </div>
    </section>
  );
}
