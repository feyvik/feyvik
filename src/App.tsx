/** @format */
import { lazy, Suspense, useEffect, useRef } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import Footer from "./components/Footer";

// Inner pages load only when someone visits them.
const About = lazy(() => import("./pages/About"));
const Projects = lazy(() => import("./pages/Projects"));
const Brand = lazy(() => import("./pages/Brand"));
const BrandDetail = lazy(() => import("./pages/BrandDetail"));

function ScrollToTop() {
  const { pathname, state } = useLocation();
  useEffect(() => {
    // Skip scroll-to-top when navigating with a section scroll target —
    // the destination page handles its own scroll in that case.
    if ((state as { scrollTo?: string } | null)?.scrollTo) return;
    window.scrollTo(0, 0);
  }, [pathname, state]);
  return null;
}

function App() {
  const aboutRef = useRef<HTMLDivElement | null>(null);
  const projectRef = useRef<HTMLDivElement | null>(null);
  const contactRef = useRef<HTMLDivElement | null>(null);

  return (
    <div className="min-h-screen">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <ScrollToTop />
      <Header
        aboutRef={aboutRef}
        projectRef={projectRef}
        contactRef={contactRef}
      />
      <Suspense fallback={null}>
        <Routes>
          <Route
            path="/"
            element={
              <Home
                aboutRef={aboutRef}
                projectRef={projectRef}
                contactRef={contactRef}
              />
            }
          />
          <Route path="/profile" element={<About />} />
          <Route path="/work" element={<Projects />} />
          <Route path="/brand" element={<Brand />} />
          <Route path="/brand/:slug" element={<BrandDetail />} />
          <Route path="/design" element={<Navigate to="/work" replace />} />
        </Routes>
      </Suspense>
      <Footer />
    </div>
  );
}

export default App;
