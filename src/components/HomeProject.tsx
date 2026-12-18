/** @format */
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";
import { PROJECTS, type Project } from "../data/projects";
import FeatherIcon, { ArrowRight } from "feather-icons-react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import AvatarTag from "./AvatarTag";
import avatarImg from "../assets/KELV2726.jpg";

const STACK = [
  "React",
  "Angular",
  "TypeScript",
  "JavaScript",
  "Tailwind CSS",
  "Bootstrap",
  "HTML5",
  "CSS3",
  "Affinity by Canva",
];

const ProjectWrapper = styled.section`
  padding: 7rem 6vw;
  background: var(--bg);

  .section-header {
    max-width: 1100px;
    margin: 0 auto 3rem;
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 2rem;
    flex-wrap: wrap;

    .left {
      .tag {
        font-family: var(--font-mono);
        font-size: 0.7rem;
        font-weight: 500;
        color: var(--primary-ink);
        letter-spacing: 0.05em;
        margin-bottom: 0.75rem;
        display: block;
      }
      h2 {
        margin: 0;
        em {
          font-style: italic;
          color: var(--primary-title);
          &::after {
            display: none;
          }
        }
      }
    }

    .view-all {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 0.7rem 1.2rem;
      border: 1.5px solid var(--border-strong);
      border-radius: 999px;
      font-size: 0.82rem;
      font-weight: 600;
      color: var(--text);
      text-decoration: none;
      white-space: nowrap;
      transition:
        border-color 0.2s ease,
        color 0.2s ease,
        gap 0.2s ease;

      &:hover {
        border-color: var(--primary);
        color: var(--primary-ink) !important;
        gap: 12px;
      }
    }
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 2.5rem 1.75rem;
    max-width: 1100px;
    margin: 0 auto;

    @media (max-width: 960px) {
      grid-template-columns: repeat(2, 1fr);
    }
    @media (max-width: 600px) {
      grid-template-columns: 1fr;
    }
  }

  .project {
    display: block;
    width: 100%;
    padding: 0;
    text-align: left;
    background: none;
    border: none;
    color: inherit;
    cursor: pointer;
  }

  .project__img {
    border-radius: 12px;
    overflow: hidden;
    aspect-ratio: 4 / 3;
    background: var(--bg-alt);
    border: 1px solid var(--border);
    transition:
      transform 0.3s ease,
      box-shadow 0.3s ease;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: top;
      transition: transform 0.6s ease;
    }
  }

  .project__meta {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 1rem;
    margin-top: 1rem;
    padding-top: 0.9rem;
    border-top: 1px solid var(--border);
  }

  .project__num {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    color: var(--accent-ink);
    margin-right: 0.6rem;
  }

  .project__title {
    font-family: var(--font-heading);
    font-size: 1.15rem;
    font-weight: 600;
    color: var(--text);
    transition: color 0.2s ease;
  }

  .project__cta {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-size: 0.78rem;
    font-weight: 600;
    color: var(--primary-ink);
    white-space: nowrap;
    transition: gap 0.2s ease;
  }

  .project:hover {
    .project__img {
      transform: translateY(-4px);
      box-shadow: var(--shadow-lg);
    }
    .project__img img {
      transform: scale(1.04);
    }
    .project__title {
      color: var(--primary-ink);
    }
    .project__cta {
      gap: 8px;
    }
  }

  .tech-section {
    max-width: 1100px;
    margin: 4rem auto 0;
    padding-top: 2.5rem;
    border-top: 1px solid var(--border);
    display: flex;
    align-items: center;
    gap: 1.5rem;
    flex-wrap: wrap;

    .tech-label {
      font-family: var(--font-mono);
      font-size: 0.68rem;
      font-weight: 500;
      color: var(--text-3);
      letter-spacing: 0.06em;
      white-space: nowrap;
    }

    .pills {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin: 0;
      padding: 0;
      list-style: none;
    }

    .pill {
      font-size: 0.75rem;
      font-weight: 500;
      padding: 0.35rem 0.875rem;
      border-radius: 4px;
      border: 1px solid var(--border);
      color: var(--text-2);
      background: var(--bg-alt);
      transition:
        border-color 0.2s ease,
        color 0.2s ease;

      &:hover {
        border-color: var(--primary-ink);
        color: var(--primary-ink);
      }
    }
  }
`;

type SectionsProps = {
  projectRef?: React.RefObject<HTMLDivElement | null>;
  /** How many projects to show. Leave empty to show all. */
  projectNumber?: number;
};

const HomeProject = ({ projectRef, projectNumber }: SectionsProps) => {
  const animRef = useScrollAnimation();
  const [selected, setSelected] = useState<Project | null>(null);

  const projects = PROJECTS.slice(0, projectNumber);
  const hasMore = projects.length < PROJECTS.length;

  return (
    <ProjectWrapper ref={projectRef}>
      <div ref={animRef} className="animate-on-scroll">
        <div className="section-header">
          <div className="left">
            <AvatarTag
              src={avatarImg}
              tag="// selected_works"
              className="mb-4"
            />
            <h2>
              Projects that <em>speak.</em>
            </h2>
          </div>
          {hasMore && (
            <Link to="/work" className="view-all">
              View all {PROJECTS.length} projects <ArrowRight size={14} />
            </Link>
          )}
        </div>

        <div className="grid">
          {projects.map((project, i) => (
            <button
              key={project.id}
              type="button"
              className="project"
              aria-label={`View ${project.name} details`}
              onClick={() => setSelected(project)}
            >
              <div className="project__img">
                <img src={project.image} alt="" loading="lazy" />
              </div>
              <div className="project__meta">
                <span>
                  <span className="project__num" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="project__title">{project.name}</span>
                </span>
                <span className="project__cta" aria-hidden="true">
                  View <ArrowRight size={13} />
                </span>
              </div>
            </button>
          ))}
        </div>

        <div className="tech-section">
          <span className="tech-label">Stack</span>
          <ul className="pills">
            {STACK.map((s) => (
              <li key={s} className="pill">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {selected && (
        <ProjectModal project={selected} onClose={() => setSelected(null)} />
      )}
    </ProjectWrapper>
  );
};

export default HomeProject;

type ProjectModalProps = {
  project: Project;
  onClose: () => void;
};

const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 110;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(8px);
`;

const ModalBox = styled.div`
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 14px;
  overflow: hidden;
  width: 100%;
  max-width: 520px;
  box-shadow: 0 32px 80px rgba(0, 0, 0, 0.25);
  position: relative;

  .modal-close {
    position: absolute;
    top: 0.75rem;
    right: 0.75rem;
    z-index: 5;
    width: 2rem;
    height: 2rem;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 6px;
    background: rgba(0, 0, 0, 0.3);
    color: #fff;
    border: none;
    cursor: pointer;
    padding: 0;
    transition: background 0.2s ease;

    &:hover {
      background: rgba(0, 0, 0, 0.5) !important;
    }
  }

  .modal-image {
    width: 100%;
    aspect-ratio: 16/9;
    overflow: hidden;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  .modal-body {
    padding: 1.5rem;

    h3 {
      font-size: 1.25rem;
      font-family: var(--font-heading);
      margin-bottom: 0.6rem;
    }

    p {
      font-size: 0.9rem;
      color: var(--text-2);
      line-height: 1.7;
      margin-bottom: 1.5rem;
    }

    .modal-actions {
      display: flex;
      gap: 0.75rem;

      a.btn-view {
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        padding: 0.75rem;
        background: var(--primary);
        color: var(--on-primary);
        border-radius: 6px;
        font-size: 0.82rem;
        font-weight: 600;
        text-decoration: none;
        transition: background 0.2s ease;

        &:hover {
          background: var(--primary-hover) !important;
          color: var(--on-primary) !important;
        }
      }

      button.btn-close {
        padding: 0.75rem 1.25rem;
        background: var(--bg-alt);
        color: var(--text-2);
        border: 1px solid var(--border);
        border-radius: 6px;
        font-size: 0.82rem;
        cursor: pointer;
        transition: border-color 0.2s ease;

        &:hover {
          border-color: var(--primary-ink);
        }
      }
    }
  }
`;

const ProjectModal = ({ project, onClose }: ProjectModalProps) => {
  // Lock page scroll and close on Escape while the modal is open
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <ModalOverlay onClick={onClose}>
      <ModalBox
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="modal-close"
          onClick={onClose}
          aria-label="Close"
          autoFocus
        >
          <FeatherIcon icon="x" size={16} />
        </button>
        <div className="modal-image">
          <img
            src={project.image}
            alt={`Screenshot of ${project.name}`}
            decoding="async"
          />
        </div>
        <div className="modal-body">
          <h3 id="project-modal-title">{project.name}</h3>
          <p>{project.description}</p>
          <div className="modal-actions">
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-view"
            >
              View project <FeatherIcon icon="external-link" size={13} />
            </a>
            <button className="btn-close" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </ModalBox>
    </ModalOverlay>
  );
};
