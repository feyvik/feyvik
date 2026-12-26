/** @format */

import { useNavigate } from "react-router-dom";
import FeatherIcon from "../FeatherIcon";
import img from "../../assets/web/hero.avif";
import imgSmall from "../../assets/web/hero-small.avif";

const Hero = () => {
  const navigate = useNavigate();
  const goTo = (scrollTo: string) => navigate("/", { state: { scrollTo } });

  return (
    <section className="hero">
      <div className="container-x hero__grid">
        <div className="hero__copy">
          <span className="eyebrow hero-enter">
            Frontend Engineer · React & Angular · Educator
          </span>

          <h1 className="hero-enter hero-enter-delay-1">
            Creating what's possible <em>through code.</em>
          </h1>

          <p className="lead hero__desc hero-enter hero-enter-delay-2">
            I build accessible, scalable web apps with React, Angular and
            TypeScript, and help open doors for the next generation of African
            developers. Right now I'm also learning logo design, brand strategy
            and AI content creation.
          </p>

          <div className="hero__actions hero-enter hero-enter-delay-3">
            <button className="btn btn-primary" onClick={() => goTo("contact")}>
              Work with me <FeatherIcon icon="arrow-right" size={16} />
            </button>
            <button
              className="btn btn-outline"
              onClick={() => goTo("projects")}
            >
              See my work
            </button>
          </div>
        </div>

        <div className="hero__visual hero-image-enter">
          <div className="hero__ring" aria-hidden="true" />
          <div className="hero__photo">
            <img
              src={img}
              srcSet={`${imgSmall} 560w, ${img} 960w`}
              sizes="(max-width: 600px) 300px, 480px"
              alt="Favour Vivian"
              width={800}
              height={1067}
              fetchPriority="high"
            />
          </div>
          <div className="hero__badge hero__badge--top">
            <FeatherIcon icon="code" size={15} />
            React · Angular · TS
          </div>
          <div className="hero__badge hero__badge--bottom">
            <FeatherIcon icon="cpu" size={15} />
            Learning brand & AI
          </div>
        </div>
      </div>

      <button
        className="hero__scroll"
        onClick={() => goTo("about")}
        aria-label="Scroll to about section"
      >
        <FeatherIcon icon="arrow-down" size={18} />
      </button>
    </section>
  );
};

export default Hero;
