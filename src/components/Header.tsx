/** @format */

import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import FeatherIcon from "feather-icons-react";
import logoBlack from "../assets/FEYVIK-LOGO-BLACK.png";
import logoWhite from "../assets/FEYVIK-LOGO-WHITE.png";

type HeaderProps = {
  aboutRef: React.RefObject<HTMLDivElement | null>;
  projectRef: React.RefObject<HTMLDivElement | null>;
  contactRef: React.RefObject<HTMLDivElement | null>;
};

type Section = "about" | "projects" | "contact";

const Header = ({ aboutRef, projectRef, contactRef }: HeaderProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  // index.html already applies the saved theme before React loads
  const [isDark, setIsDark] = useState(() =>
    document.documentElement.classList.contains("dark"),
  );
  const navigate = useNavigate();

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  const refs: Record<Section, React.RefObject<HTMLDivElement | null>> = {
    about: aboutRef,
    projects: projectRef,
    contact: contactRef,
  };

  const goTo = (section: Section) => {
    setMenuOpen(false);
    const el = refs[section].current;
    if (el) el.scrollIntoView({ behavior: "smooth" });
    else navigate("/", { state: { scrollTo: section } });
  };

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) =>
      e.key === "Escape" && setMenuOpen(false);
    document.body.setAttribute("data-scroll-locked", "");
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.removeAttribute("data-scroll-locked");
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const links = (
    <>
      <li>
        <button onClick={() => goTo("about")}>About</button>
      </li>
      <li>
        <button onClick={() => goTo("projects")}>Projects</button>
      </li>
      <li>
        <NavLink to="/work" onClick={() => setMenuOpen(false)}>
          Work
        </NavLink>
      </li>
      <li>
        <NavLink to="/brand" onClick={() => setMenuOpen(false)}>
          Brand
        </NavLink>
      </li>
      <li>
        <NavLink to="/profile" onClick={() => setMenuOpen(false)}>
          Profile
        </NavLink>
      </li>
      <li>
        <button onClick={() => goTo("contact")}>Contact</button>
      </li>
    </>
  );

  return (
    <>
      <header className={`site-header ${isScrolled ? "is-scrolled" : ""}`}>
        <div className="container-x site-header__inner">
          <Link to="/" className="site-header__logo" aria-label="Feyvik, home">
            <img src={isDark ? logoWhite : logoBlack} alt="Feyvik" />
          </Link>

          <nav aria-label="Main">
            <ul className="site-nav">{links}</ul>
          </nav>

          <div className="site-header__actions">
            <button
              className="icon-btn"
              onClick={toggleTheme}
              aria-label={
                isDark ? "Switch to light mode" : "Switch to dark mode"
              }
            >
              <FeatherIcon icon={isDark ? "sun" : "moon"} size={16} />
            </button>
            <button
              className="btn btn-primary btn-sm site-header__cta"
              onClick={() => goTo("contact")}
            >
              Work with me
            </button>
            <button
              className="icon-btn site-header__menu"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
            >
              <FeatherIcon icon="menu" size={18} />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`drawer-overlay ${menuOpen ? "is-open" : ""}`}
        onClick={() => setMenuOpen(false)}
      />
      <aside
        className={`drawer ${menuOpen ? "is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!menuOpen}
      >
        <div className="drawer__top">
          <img src={isDark ? logoWhite : logoBlack} alt="" />
          <button
            className="icon-btn"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            <FeatherIcon icon="x" size={18} />
          </button>
        </div>
        <ul className="drawer__links">{links}</ul>
        <button
          className="btn btn-primary"
          style={{ width: "100%" }}
          onClick={() => goTo("contact")}
        >
          Work with me
        </button>
      </aside>
    </>
  );
};

export default Header;
