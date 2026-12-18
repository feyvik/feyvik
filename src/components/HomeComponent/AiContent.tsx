/** @format */

import { useState } from "react";
import FeatherIcon from "feather-icons-react";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import { AI_DOCUMENTS, AI_POSTS, AI_VIDEOS } from "../../data/aiContent";

const TABS = [
  { id: "videos", label: "Videos", count: AI_VIDEOS.length },
  { id: "content", label: "Content", count: AI_POSTS.length },
  { id: "documents", label: "Documents", count: AI_DOCUMENTS.length },
] as const;

type TabId = (typeof TABS)[number]["id"];

// A local file plays in the page; anything else (YouTube, TikTok...) opens in a new tab.
const isVideoFile = (src: string) => /\.(mp4|webm|mov)$/i.test(src);

function EmptyState({ label }: { label: string }) {
  return (
    <div className="ai-empty">
      <FeatherIcon icon="clock" size={22} />
      <p>
        <strong>{label} coming soon.</strong> I'm working on the first pieces.
      </p>
    </div>
  );
}

function Videos() {
  if (AI_VIDEOS.length === 0) return <EmptyState label="Videos" />;

  return (
    <ul className="ai-grid">
      {AI_VIDEOS.map((v) => (
        <li key={v.title} className="card ai-item">
          {isVideoFile(v.src) ? (
            <video controls preload="none" poster={v.cover} src={v.src} />
          ) : (
            <a
              href={v.src}
              target="_blank"
              rel="noopener noreferrer"
              className="ai-item__thumb"
            >
              {v.cover && <img src={v.cover} alt="" loading="lazy" />}
              <span className="ai-item__play">
                <FeatherIcon icon="play" size={20} />
              </span>
            </a>
          )}
          <div className="ai-item__body">
            <h3>{v.title}</h3>
            {v.description && <p>{v.description}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}

function Posts() {
  if (AI_POSTS.length === 0) return <EmptyState label="Posts" />;

  return (
    <ul className="ai-grid">
      {AI_POSTS.map((p) => (
        <li key={p.title} className="card ai-item">
          <img src={p.image} alt="" loading="lazy" className="ai-item__image" />
          <div className="ai-item__body">
            <h3>{p.title}</h3>
            {p.description && <p>{p.description}</p>}
            {p.link && (
              <a
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
                className="link-arrow"
              >
                View post <FeatherIcon icon="arrow-up-right" size={14} />
              </a>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

function Documents() {
  if (AI_DOCUMENTS.length === 0) return <EmptyState label="Documents" />;

  return (
    <ul className="ai-docs">
      {AI_DOCUMENTS.map((d) => (
        <li key={d.title}>
          <a
            href={d.src}
            target="_blank"
            rel="noopener noreferrer"
            className="card card-hover ai-doc"
          >
            <span className="service__icon">
              <FeatherIcon icon="file-text" size={20} />
            </span>
            <span className="ai-doc__text">
              <strong>{d.title}</strong>
              {d.description && <span>{d.description}</span>}
            </span>
            <FeatherIcon icon="external-link" size={16} />
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function AiContent() {
  const animRef = useScrollAnimation(0.1);
  const [tab, setTab] = useState<TabId>("videos");

  return (
    <section className="section" id="ai-content">
      <div ref={animRef} className="container-x animate-on-scroll">
        <div className="section-head">
          <div>
            <span className="eyebrow">AI content</span>
            <h2>
              Learning AI <em>in public.</em>
            </h2>
          </div>
          <p className="lead">
            Videos, posts and guides about AI tools and workflows, shared as I
            learn them.
          </p>
        </div>

        <div className="ai-tabs" role="tablist" aria-label="AI content type">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`ai-tab-${t.id}`}
              aria-selected={tab === t.id}
              aria-controls={`ai-panel-${t.id}`}
              className="ai-tab"
              onClick={() => setTab(t.id)}
            >
              {t.label}
              <span className="ai-tab__count">{t.count}</span>
            </button>
          ))}
        </div>

        <div
          role="tabpanel"
          id={`ai-panel-${tab}`}
          aria-labelledby={`ai-tab-${tab}`}
          className="ai-panel"
        >
          {tab === "videos" && <Videos />}
          {tab === "content" && <Posts />}
          {tab === "documents" && <Documents />}
        </div>
      </div>
    </section>
  );
}
