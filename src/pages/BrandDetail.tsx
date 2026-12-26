/** @format */

import { Link, Navigate, useParams } from "react-router-dom";
import FeatherIcon from "../components/FeatherIcon";
import { BRANDS } from "../data/brands";

export default function BrandDetail() {
  const { slug } = useParams();
  const index = BRANDS.findIndex((b) => b.slug === slug);
  if (index === -1) return <Navigate to="/brand" replace />;

  const brand = BRANDS[index];
  const next = BRANDS[(index + 1) % BRANDS.length];

  return (
    <main id="main" className="brand-detail">
      <div className="container-x">
        <Link to="/brand" className="page-hero__back">
          <FeatherIcon icon="arrow-left" size={15} /> All brands
        </Link>

        <header className="brand-detail__head">
          <span className="eyebrow">
            {brand.category} · {brand.year}
          </span>
          <h1>{brand.name}</h1>
          <p className="lead">{brand.tagline}</p>
        </header>

        <div className="brand-detail__grid">
          <div className="brand-detail__images">
            {brand.images.map((image, i) => (
              <img
                key={image.large}
                src={image.large}
                srcSet={`${image.small} 660w, ${image.large} 1080w`}
                sizes="(max-width: 900px) 90vw, 640px"
                alt={`${brand.name} brand image ${i + 1}`}
                loading={i === 0 ? "eager" : "lazy"}
                fetchPriority={i === 0 ? "high" : "auto"}
                decoding="async"
              />
            ))}
          </div>

          <dl className="brand-detail__facts">
            <div>
              <dt>The brief</dt>
              <dd>{brand.brief}</dd>
            </div>
            <div>
              <dt>The idea</dt>
              <dd>{brand.idea}</dd>
            </div>
            <div>
              <dt>Colours</dt>
              <dd className="brand-detail__colors">
                {brand.colors.map((c) => (
                  <span key={c.hex}>
                    <i style={{ background: c.hex }} aria-hidden="true" />
                    {c.name} <code>{c.hex}</code>
                  </span>
                ))}
              </dd>
            </div>
            {brand.typefaces && (
              <div>
                <dt>Typefaces</dt>
                <dd>{brand.typefaces.join(", ")}</dd>
              </div>
            )}
            <div>
              <dt>Used on</dt>
              <dd className="brand-detail__tags">
                {brand.usedOn.map((u) => (
                  <span key={u} className="chip">
                    {u}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </div>

        {BRANDS.length > 1 && (
          <Link to={`/brand/${next.slug}`} className="brand-detail__next">
            Next brand: <strong>{next.name}</strong>
            <FeatherIcon icon="arrow-right" size={16} />
          </Link>
        )}
      </div>
    </main>
  );
}
