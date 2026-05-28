import { motion } from "framer-motion";

const EMAIL = "toriewhite9@gmail.com";
const GITHUB_URL = "https://github.com/toriewhite-commits";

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
        <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
          GitHub ↗
        </a>
      </div>
    </section>
  );
}
