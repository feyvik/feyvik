/** @format */

import PageHero from "../components/PageHero";
import BrandCard from "../components/BrandCard";
import { BRANDS } from "../data/brands";
import { BRAND_PROCESS } from "../data/profile";

export default function Brand() {
  return (
    <main id="main">
      <PageHero
        eyebrow="Logo & brand strategy"
        title={
          <>
            Logos and <em>identities.</em>
          </>
        }
        description="Brands I've designed while learning logo design and brand strategy. Open one to see the brief, the idea and how the identity comes together."
      />

      <section className="section">
        <div className="container-x">
          <h2 className="sr-only">All brands</h2>
          <div className="brand-grid">
            {BRANDS.map((brand) => (
              <BrandCard key={brand.slug} brand={brand} loading="eager" />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container-x brand-process">
          <span className="eyebrow">How I work</span>
          <h2>
            My brand <em>process.</em>
          </h2>
          <ol>
            {BRAND_PROCESS.map((step, i) => (
              <li key={step.title}>
                <span className="brand-process__num">0{i + 1}</span>
                <strong>{step.title}</strong>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </main>
  );
}
