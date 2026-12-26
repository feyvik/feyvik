/** @format */
import { useEffect, useRef } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Brand from "./pages/Brand";
import BrandDetail from "./pages/BrandDetail";
import Footer from "./components/Footer";
import { PAGES } from "./data/pages";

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

// Updates the browser title and description when the page changes.
function PageMeta() {
  const { pathname } = useLocation();
  useEffect(() => {
    const page = PAGES[pathname] ?? PAGES["/"];
    document.title = page.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", page.description);
  }, [pathname]);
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
      <PageMeta />
      <Header
        aboutRef={aboutRef}
        projectRef={projectRef}
        contactRef={contactRef}
      />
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
      <Footer />
    </div>
  );
}

export default App;
