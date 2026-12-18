/** @format */

import { Link } from "react-router-dom";
import type { Brand } from "../data/brands";

export default function BrandCard({ brand }: { brand: Brand }) {
  return (
    <Link to={`/brand/${brand.slug}`} className="brand-card">
      <div className="brand-card__img">
        <img src={brand.logo} alt="" loading="lazy" decoding="async" />
      </div>
      <div className="brand-card__meta">
        <h3>{brand.name}</h3>
        <p>{brand.category}</p>
      </div>
    </Link>
  );
}
