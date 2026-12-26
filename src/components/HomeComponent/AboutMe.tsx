/** @format */

import styled from "styled-components";
import { Link } from "react-router";
import FeatherIcon from "../FeatherIcon";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import img from "../../assets/web/about-portrait.avif";
import imgSmall from "../../assets/web/about-portrait-small.avif";

const AboutWrapper = styled.section`
  padding: clamp(5rem, 10vw, 8rem) 6vw;

  .about-grid {
    display: grid;
    grid-template-columns: 0.85fr 1.15fr;
    gap: clamp(3rem, 6vw, 5.5rem);
    align-items: center;
    max-width: 1100px;
    margin: 0 auto;

    /* text column outgrows the portrait here, so pin the portrait to the top */
    @media (max-width: 1100px) {
      align-items: start;

      .portrait {
        position: sticky;
        top: 120px;
      }
    }

    @media (max-width: 860px) {
      grid-template-columns: 1fr;

      .portrait {
        position: relative;
        top: auto;
      }
    }
  }

  /* portrait on a solid black block */
  .portrait {
    position: relative;
    margin: 0 18px 18px 0;

    @media (max-width: 860px) {
      max-width: 380px;
    }

    &::before {
      content: "";
      position: absolute;
      inset: 18px -18px -18px 18px;
      background: var(--secondary);
      border-radius: 14px;

      .dark & {
        background: var(--primary);
      }
    }

    img {
      position: relative;
      width: 100%;
      aspect-ratio: 4 / 5;
      object-fit: cover;
      object-position: 50% 38%;
      border-radius: 14px;
    }

    .badge {
      position: absolute;
      left: -14px;
      bottom: 28px;
      display: flex;
      align-items: center;
      gap: 0.6rem;
      padding: 0.7rem 1rem;
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 10px;
      box-shadow: var(--shadow);
      font-size: 0.78rem;
      font-weight: 600;
      color: var(--text);

      span {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: var(--primary);
      }
    }
  }

  .section-tag {
    display: block;
    font-family: var(--font-mono);
    font-size: 0.72rem;
    font-weight: 500;
    letter-spacing: 0.05em;
    color: var(--accent-ink);
    margin-bottom: 1rem;
  }

  p {
    font-size: 1.02rem;
    line-height: 1.8;
    color: var(--text-2);
  }

  p + p {
    margin-top: 1.1rem;
  }

  .stats {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    margin-top: 2.25rem;
    border-top: 1px solid var(--border);
    border-bottom: 1px solid var(--border);

    @media (max-width: 480px) {
      grid-template-columns: 1fr;
    }

    .stat {
      padding: 1.1rem 1rem 1rem 0;

      & + .stat {
        padding-left: 1rem;
        border-left: 1px solid var(--border);

        @media (max-width: 480px) {
          padding-left: 0;
          border-left: 0;
        }
      }

      .num {
        font-family: var(--font-heading);
        font-size: 1.75rem;
        font-weight: 700;
        line-height: 1.1;
        color: var(--text);
      }

      .lbl {
        margin-top: 0.3rem;
        font-size: 0.78rem;
        color: var(--text-3);
      }
    }
  }

  .read-link {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    margin-top: 2.25rem;
    font-size: 0.88rem;
    font-weight: 600;
    color: var(--primary-ink);
    text-decoration: none;
    transition: gap 0.2s ease;

    &:hover {
      gap: 12px;
      color: var(--primary-ink) !important;
    }
  }
`;

type SectionsProps = {
  aboutRef: React.RefObject<HTMLDivElement | null>;
};

const AboutMe = ({ aboutRef }: SectionsProps) => {
  const animRef = useScrollAnimation();

  return (
    <AboutWrapper ref={aboutRef}>
      <div ref={animRef} className="animate-on-scroll">
        <div className="about-grid">
          <figure className="portrait">
            <img
              src={img}
              srcSet={`${imgSmall} 620w, ${img} 960w`}
              sizes="(max-width: 860px) 350px, 440px"
              alt="Favour Vivian"
              loading="lazy"
            />
            <figcaption className="badge">
              <span aria-hidden="true" />
              Founder, FLE Tribe
            </figcaption>
          </figure>

          <div>
            <span className="section-tag">// about_me</span>
            <h2 className="mb-2">
              I build interfaces that work - and <em>looks the part.</em>
            </h2>

            <p>
              Frontend developer with a strong focus on React, Angular,
              TypeScript, and Tailwind CSS — building responsive,
              well-structured web applications that are clean under the hood and
              polished on the surface. I also work with Bootstrap and vanilla
              JavaScript for flexible, cross-project solutions.
            </p>
            <p>
              Beyond code, I'm actively learning logo design and brand strategy
              — exploring how visual identity, typography, and layout decisions
              shape how people experience a product. I'm also learning how to
              become an AI influencer, sharing what I discover about AI along
              the way.
            </p>

            <div className="stats">
              <div className="stat">
                <div className="num">Angular</div>
                <div className="lbl">Primary Framework</div>
              </div>
              <div className="stat">
                <div className="num">React</div>
                <div className="lbl">Secondary Framework</div>
              </div>
              <div className="stat">
                <div className="num" style={{ fontFamily: "system-ui" }}>
                  ∞
                </div>
                <div className="lbl">Always Learning</div>
              </div>
            </div>

            <Link to="/profile" className="read-link">
              Read my full profile <FeatherIcon icon="arrow-right" size={15} />
            </Link>
          </div>
        </div>
      </div>
    </AboutWrapper>
  );
};

export default AboutMe;
