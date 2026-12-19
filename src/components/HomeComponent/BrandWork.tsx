/** @format */

import { Link } from "react-router-dom";
import FeatherIcon from "feather-icons-react";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import BrandCard from "../BrandCard";
import { BRANDS } from "../../data/brands";

// Home page preview: the latest three brands, linking to /brand.
export default function BrandWork() {
  const animRef = useScrollAnimation(0.1);

  return (
    <section className="section section-alt">
      <div ref={animRef} className="container-x animate-on-scroll">
        <div className="section-head">
          <div>
            <span className="eyebrow">Logo & brand strategy</span>
            <h2>
              Logos and <em>identities.</em>
            </h2>
          </div>
          <Link to="/brand" className="btn btn-outline btn-sm">
            See all brand work <FeatherIcon icon="arrow-right" size={14} />
          </Link>
        </div>

        <div className="brand-grid">
          {BRANDS.slice(0, 3).map((brand) => (
            <BrandCard key={brand.slug} brand={brand} />
          ))}
        </div>
      </div>
    </section>
  );
}
