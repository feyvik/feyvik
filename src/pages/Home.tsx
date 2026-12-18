/** @format */
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Hero from "../components/HomeComponent/Hero";
import AboutMe from "../components/HomeComponent/AboutMe";
import Services from "../components/HomeComponent/Services";
import HomeProject from "../components/HomeProject";
import BrandWork from "../components/HomeComponent/BrandWork";
// import AiContent from "../components/HomeComponent/AiContent";
import Learning from "../components/HomeComponent/Learning";
import ContactSection from "../components/HomeComponent/ContactSection";

type SectionsProps = {
  aboutRef: React.RefObject<HTMLDivElement | null>;
  projectRef: React.RefObject<HTMLDivElement | null>;
  contactRef: React.RefObject<HTMLDivElement | null>;
};

const Home = ({ aboutRef, projectRef, contactRef }: SectionsProps) => {
  const location = useLocation();

  useEffect(() => {
    const scrollTo = (location.state as { scrollTo?: string } | null)?.scrollTo;
    if (!scrollTo) return;

    // Small delay lets the page finish rendering before scrolling
    const timer = setTimeout(() => {
      const refMap: Record<string, React.RefObject<HTMLDivElement | null>> = {
        about: aboutRef,
        projects: projectRef,
        contact: contactRef,
      };
      refMap[scrollTo]?.current?.scrollIntoView({ behavior: "smooth" });
    }, 150);

    return () => clearTimeout(timer);
  }, [location.state, aboutRef, projectRef, contactRef]);

  return (
    <main id="main">
      <Hero />
      <AboutMe aboutRef={aboutRef} />
      <Services />
      <HomeProject projectRef={projectRef} projectNumber={3} />
      <BrandWork />
      {/* <AiContent /> */}
      <Learning />
      <ContactSection contactRef={contactRef} />
    </main>
  );
};

export default Home;
