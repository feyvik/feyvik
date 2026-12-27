/** @format */

import FeatherIcon from "../FeatherIcon";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import { EMAIL, SOCIALS } from "../../data/profile";
import img from "../../assets/web/contact-avatar.jpg";

type SectionsProps = {
  contactRef: React.RefObject<HTMLDivElement | null>;
};

const OPTIONS = [
  {
    icon: "code",
    title: "Hire me",
    text: "React & Angular roles, contracts and builds",
    subject: "Let's work together",
  },
  {
    icon: "cpu",
    title: "AI content collabs",
    text: "Partnerships and content as I grow as an AI creator",
    subject: "AI content collaboration",
  },
  {
    icon: "mic",
    title: "Teach or speak",
    text: "Workshops, mentorship and community events",
    subject: "Workshop / speaking request",
  },
] as const;

export default function ContactSection({ contactRef }: SectionsProps) {
  const animRef = useScrollAnimation();

  return (
    <section ref={contactRef} className="section contact">
      <div
        ref={animRef}
        className="container-x animate-on-scroll contact__grid"
      >
        <div className="contact__intro">
          <span className="eyebrow">Get in touch</span>
          <h2>
            Let's build <em>what's next.</em>
          </h2>
          <p className="lead">
            Tell me about your team, what you need and your timeline. Whether
            it's a product, a collaboration or a classroom — I'd love to hear
            from you.
          </p>

          <div className="contact__person">
            <img src={img} alt="" width={56} height={56} className="border-2 border-accent/40" loading="lazy" />
            <div>
              <p className="contact__small">Or email me directly</p>
              <a className="contact__email" href={`mailto:${EMAIL}`}>
                {EMAIL}
              </a>
            </div>
          </div>

          <div className="contact__socials">
            {SOCIALS.slice(0, 4).map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="chip"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        <div className="contact__options">
          {OPTIONS.map((o, i) => (
            <a
              key={o.title}
              className={`card card-hover contact-option ${i === 0 ? "card--dark" : ""}`}
              href={`mailto:${EMAIL}?subject=${encodeURIComponent(o.subject)}`}
            >
              <span className="service__icon">
                <FeatherIcon icon={o.icon} size={20} />
              </span>
              <span className="contact-option__text">
                <strong>{o.title}</strong>
                <span>{o.text}</span>
              </span>
              <FeatherIcon
                icon="arrow-up-right"
                size={18}
                className="contact-option__arrow"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
