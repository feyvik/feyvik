/** @format */

const timelineData = [
  {
    startYear: "2025",
    endYear: "Present",
    title: "Founder, FLE Tribe",
    description:
      "Founded a community helping beginners learn tech through structured, hands-on support — making technical education more accessible.",
  },
  {
    startYear: "2024",
    endYear: "2026",
    title: "Phreetech — Frontend Engineer",
    description:
      "Converted design prototypes into fully responsive layouts and integrated APIs, optimizing performance through refactoring and lazy loading.",
  },
  {
    startYear: "2021",
    endYear: "2024",
    title: "HouseAfrica — Lead Frontend Engineer",
    description:
      "Led frontend engineering for three years, building and refactoring responsive applications across Angular and React, and working closely with designers to ship consistent, polished products.",
  },
  {
    startYear: "2022",
    endYear: "2022",
    title: "KodeCamp — React Tutor and Team Lead",
    description:
      "Taught React development, led student teams through real projects, and ran one-on-one sessions to close individual learning gaps.",
  },
  {
    startYear: "2020",
    endYear: "2024",
    title: "HelixGade — Frontend Developer",
    description:
      "Built frontend interfaces using Angular and React, strengthening my foundation in component-based development.",
  },
  {
    startYear: "2019",
    endYear: "2019",
    title: "Primedsoft — Frontend Developer (Intern)",
    description:
      "Started my journey in tech, learning HTML, CSS, JavaScript, and Bootstrap while building my first responsive interfaces.",
  },
];

// One list for all screen sizes: a single line on the left on mobile,
// a centre line with entries alternating sides from md up.
export default function CareerTimeline() {
  return (
    <section className="py-16 px-6">
      <h2 className="text-5xl text-center mb-20">Career Timeline</h2>

      <div className="relative max-w-5xl mx-auto">
        <div
          className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-[var(--border-strong)]"
          aria-hidden="true"
        />

        <ol className="flex flex-col gap-12 md:gap-16">
          {timelineData.map((item, index) => {
            const onLeft = index % 2 === 1;
            const years =
              item.startYear === item.endYear
                ? item.startYear
                : `${item.startYear} - ${item.endYear}`;

            return (
              <li
                key={item.title}
                className="relative md:grid md:grid-cols-2 md:gap-x-12"
              >
                <span
                  className="absolute left-4 md:left-1/2 top-1.5 w-3.5 h-3.5 rounded-full bg-primary -translate-x-1/2"
                  aria-hidden="true"
                />
                <div
                  className={`pl-12 ${
                    onLeft
                      ? "md:pl-0 md:pr-8 md:text-right"
                      : "md:col-start-2 md:pl-8"
                  }`}
                >
                  <p className="text-xl md:text-2xl text-[var(--primary-ink)] mb-2 font-semibold">
                    {years}
                  </p>
                  <h3 className="text-lg md:text-xl mb-2">{item.title}</h3>
                  <p className="leading-relaxed">{item.description}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
