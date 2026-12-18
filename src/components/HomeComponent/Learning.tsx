/** @format */

import FeatherIcon from "feather-icons-react";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import { LEARNING } from "../../data/profile";

export default function Learning() {
  const animRef = useScrollAnimation(0.1);

  return (
    <section className="section section-alt">
      <div ref={animRef} className="container-x animate-on-scroll learning">
        <div className="learning__intro">
          <span className="eyebrow">Currently learning</span>
          <h2>
            Always a <em>student.</em>
          </h2>
          <p className="lead">
            I'm a developer first, but I don't stop at code. Here's what I'm
            learning right now, and sharing as I go.
          </p>
        </div>

        <ul className="learning__list">
          {LEARNING.map((item, i) => (
            <li
              key={item.title}
              className={`card card-hover learning-card ${i === 0 ? "card--teal" : ""}`}
            >
              <span className="service__icon">
                <FeatherIcon icon={item.icon} size={20} />
              </span>
              <div>
                <div className="learning-card__head">
                  <h3>{item.title}</h3>
                </div>
                <p>{item.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
