/** @format */

import { Link } from "react-router-dom";
import img from "../assets/web/profile.avif";
import imgSmall from "../assets/web/profile-small.avif";

const INTRO = [
  "I've spent the past few years building for the web as a frontend developer, turning designs and ideas into functional, user-friendly digital experiences. Along the way, I've developed an interest in something beyond writing code: understanding how design shapes the way people experience a product, and how visual identity makes a brand memorable.",
  "That curiosity is what led me to start learning logo design and brand strategy.",
];

const CHAPTERS = [
  {
    title: "Where I've been",
    paragraphs: [
      "My journey has been about more than building interfaces. It's also been about collaboration, problem-solving, and helping people understand technology.",
      "As a frontend developer, I've worked on turning designs into responsive applications, integrating APIs, improving performance, and ensuring that what gets built reflects the intended experience.",
      "Teaching has also become an important part of my journey. Through mentoring and working with beginners, I've learned that understanding something deeply means being able to break it down and help someone else understand it, too.",
      "That same belief shapes my interest in building communities and creating pathways for people who are just starting their tech journey.",
    ],
  },
  {
    title: "Where I am now",
    paragraphs: [
      "I'm continuing to deepen my knowledge of frontend engineering in React and Angular while learning logo design and brand strategy. I'm interested in the relationship between how a product works and how it communicates its identity to the world.",
      "I'm also exploring AI-assisted development as another way to approach problem-solving, improve workflows, and build more effectively.",
      "Alongside that, I'm learning how to become an AI influencer: creating content about AI tools and workflows, and sharing what I learn in public.",
      "For me, learning doesn't stop at mastering a tool or a framework. It's about understanding the principles behind the work and becoming better at applying them.",
    ],
  },
  {
    title: "What drives me",
    paragraphs: [
      "I'm passionate about making technology more accessible to the next generation of African developers. Through teaching, sharing what I learn, and building communities, I want to help beginners find direction, develop practical skills, and discover opportunities in tech.",
      "I'm here to keep learning, keep building, and help others grow along the way.",
    ],
  },
];

export default function AboutHero() {
  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-5xl mx-auto">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-[var(--text-2)] hover:text-[var(--primary-ink)] transition-colors mb-12"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-4 h-4"
            aria-hidden="true"
          >
            <path d="m12 19-7-7 7-7"></path>
            <path d="M19 12H5"></path>
          </svg>
          Back to Home
        </Link>

        <div className="flex flex-col md:flex-row items-center md:items-center gap-8 md:gap-12 text-center md:text-left">
          <div className="w-44 h-44 md:w-60 md:h-60 rounded-full overflow-hidden bg-secondary border-4 border-accent/40 shadow-xl flex-shrink-0">
            <img
              src={img}
              srcSet={`${imgSmall} 320w, ${img} 480w`}
              sizes="(max-width: 767px) 176px, 240px"
              alt="Favour Vivian"
              width={480}
              height={640}
              className="w-full h-full object-cover object-top"
            />
          </div>

          <div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl mb-5">
              Favour Vivian
            </h1>
            <p className="text-lg md:text-xl leading-relaxed text-[var(--text-2)] max-w-xl">
              Frontend engineer working in React and Angular, currently learning
              logo design, brand strategy and how to become an AI influencer.
            </p>
          </div>
        </div>

        <div className="mt-16 md:mt-20 pt-12 md:pt-16 border-t border-[var(--border)]">
          <div className="max-w-3xl">
            <div className="space-y-5">
              {INTRO.map((p, i) => (
                <p
                  key={i}
                  className={
                    i === 0
                      ? "text-xl md:text-2xl leading-relaxed text-[var(--text)]"
                      : "text-lg leading-[1.8] text-[var(--text-2)]"
                  }
                >
                  {p}
                </p>
              ))}
            </div>

            {CHAPTERS.map((c) => (
              <section key={c.title} className="mt-14 md:mt-16">
                <h2 className="flex items-center gap-4 text-2xl md:text-3xl mb-6">
                  <span
                    className="w-8 h-[3px] rounded-full bg-primary flex-shrink-0"
                    aria-hidden="true"
                  />
                  {c.title}
                </h2>
                <div className="space-y-5">
                  {c.paragraphs.map((p, i) => (
                    <p
                      key={i}
                      className="text-lg leading-[1.8] text-[var(--text-2)]"
                    >
                      {p}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
