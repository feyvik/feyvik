/** @format */

import { useScrollAnimation } from "../hooks/useScrollAnimation";
import kodecamp from "../assets/kodecamp_team_logo.jpeg";
import helixgade from "../assets/helixgade.png";
import phreetech from "../assets/phreetech.jpeg";
import sytemap from "../assets/sytmap.jpeg";
import primedsoft from "../assets/primedsoft_logo.jpeg";

const CERTIFICATES = [
  {
    title: "Thrive in a Remote Environment",
    url: "https://app.talstack.com/certificate/51cff7e4-f9b9-40f8-8e41-107c2f5df506/verification",
  },
  {
    title: "Take Ownership of Your Work",
    url: "https://app.talstack.com/certificate/ca600643-034b-47e8-a13b-782e49ce9d6d/verification",
  },
  {
    title: "Effective Problem Solving",
    url: "https://app.talstack.com/certificate/1982ccbb-389c-4d72-b09a-52c200dca069/verification",
  },
  {
    title: "Collaborate with Your Team",
    url: "https://app.talstack.com/certificate/9ee0201d-58f7-42d2-adfe-b147ff1f202a/verification",
  },
  {
    title: "Time Management",
    url: "https://app.talstack.com/certificate/76848f86-c605-4719-8bf9-ee9aa0fd10c3/verification",
  },
];

const COMMUNITY = [
  {
    role: "Community Lead & Founder",
    org: "FLE Tribe",
    period: "2025 – Present",
    description:
      "Built and continue to grow a free peer-learning community focused on frontend engineering, pairing beginners with mentors and creating structured curricula that are openly accessible.",
  },
  {
    role: "Tech Educator",
    org: "Independent",
    period: "2022 – Present",
    description:
      "Deliver free workshops and one-on-one sessions on HTML, CSS, JavaScript, and React for people entering tech from non-traditional backgrounds.",
  },
  {
    role: "Registration Volunteer",
    org: "DevFest",
    period: "2025",
    description:
      "Volunteered on the registration team for DevFest, supporting attendee check-in and on-the-day coordination for a large developer community gathering.",
  },
  {
    role: "Registration Volunteer",
    org: "Tech4Good",
    period: "2025",
    description:
      "Volunteered on the registration team for T4G, supporting attendee check-in and on-the-day coordination for a large developer community gathering.",
  },
];

const COMPANIES = [
  { src: kodecamp, name: "KodeCamp" },
  { src: helixgade, name: "HelixGade" },
  { src: phreetech, name: "Phreetech" },
  { src: sytemap, name: "Sytemap" },
  { src: primedsoft, name: "Primedsoft" },
];

function Community() {
  const ref = useScrollAnimation(0.1);

  return (
    <section className="section pf-community">
      <div ref={ref} className="container-x animate-on-scroll">
        <div className="pf-head pf-head--split">
          <div>
            <p className="pf-label">Volunteer & community</p>
            <h2>Giving back to the ecosystem.</h2>
          </div>
          <p className="pf-head__note">
            Teaching, mentoring, and community-building alongside the day job,
            because access to tech education should never be a privilege.
          </p>
        </div>

        <div className="pf-community__grid">
          {COMMUNITY.map((c) => (
            <article key={c.org} className="pf-give">
              <p className="pf-give__period">{c.period}</p>
              <h3>{c.role}</h3>
              <p className="pf-give__org">{c.org}</p>
              <p className="pf-give__desc">{c.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Certificates() {
  const ref = useScrollAnimation(0.1);

  return (
    <section className="section">
      <div ref={ref} className="container-x animate-on-scroll pf-certs">
        <div>
          <p className="pf-label">Certifications</p>
          <h2>Learning never stops.</h2>
          <p className="pf-head__note">
            Short courses from Talstack, all completed in 2025, on the habits
            behind good work.
          </p>
        </div>

        <ul className="pf-certs__list">
          {CERTIFICATES.map((c) => (
            <li key={c.title}>
              <a href={c.url} target="_blank" rel="noopener noreferrer">
                <span className="pf-certs__title">{c.title}</span>
                <span className="pf-certs__meta">Talstack · 2025</span>
                <span className="pf-certs__verify">
                  Verify
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M7 17 17 7" />
                    <path d="M8 7h9v9" />
                  </svg>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Companies() {
  return (
    <section className="pf-logos">
      <div className="container-x">
        <p className="pf-label">Teams I've worked with</p>
        <ul className="pf-logos__row">
          {COMPANIES.map((c) => (
            <li key={c.name}>
              <img src={c.src} alt={c.name} loading="lazy" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function ProfileExtras() {
  return (
    <>
      <Community />
      <Certificates />
      <Companies />
    </>
  );
}
