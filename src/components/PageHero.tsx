/** @format */

import { Link } from "react-router-dom";
import FeatherIcon from "feather-icons-react";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  description: string;
  tags?: string[];
};

export default function PageHero({ eyebrow, title, description, tags }: Props) {
  return (
    <section className="page-hero">
      <div className="container-x">
        <Link to="/" className="page-hero__back">
          <FeatherIcon icon="arrow-left" size={15} /> Back to home
        </Link>
        <span className="eyebrow hero-enter">{eyebrow}</span>
        <h1 className="hero-enter hero-enter-delay-1">{title}</h1>
        <p className="lead hero-enter hero-enter-delay-2">{description}</p>
        {tags && (
          <div className="page-hero__tags hero-enter hero-enter-delay-3">
            {tags.map((t) => (
              <span key={t} className="chip chip-teal">
                {t}
              </span>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
