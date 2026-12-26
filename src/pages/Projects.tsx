/** @format */

import HomeProject from "../components/HomeProject";
import PageHero from "../components/PageHero";

const Projects = () => {
  return (
    <main id="main">
      <PageHero
        eyebrow="Engineering work"
        title={
          <>
            Development <em>portfolio.</em>
          </>
        }
        description="From scalable web applications to AI-assisted builds — projects that solve real problems with clean, maintainable code."
        tags={["React", "Angular", "TypeScript", "Tailwind CSS"]}
      />
      <HomeProject />
    </main>
  );
};

export default Projects;
