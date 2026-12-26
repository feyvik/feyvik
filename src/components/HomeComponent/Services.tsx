/** @format */

import FeatherIcon from "feather-icons-react";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import { EMAIL, SERVICES } from "../../data/profile";

export default function Services() {
  const animRef = useScrollAnimation();

  return (
    <section className="section section-alt">
      <div ref={animRef} className="container-x animate-on-scroll">
        <div className="section-head center">
          <span className="eyebrow center">How we can work together</span>
          <h2>
            Ways to <em>engage.</em>
          </h2>
        </div>

        <div className="services">
          {SERVICES.map((s, i) => (
            <article
              key={s.title}
              className={`card card-hover service ${i === 1 ? "card--dark" : ""}`}
            >
              <div className="service__top">
                <span className="service__icon">
                  <FeatherIcon icon={s.icon} size={20} />
                </span>
                <span className="service__num">0{i + 1}</span>
              </div>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
              <a
                className="link-arrow"
                href={`mailto:${EMAIL}?subject=${encodeURIComponent(s.subject)}`}
              >
                {s.cta} <FeatherIcon icon="arrow-right" size={15} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
