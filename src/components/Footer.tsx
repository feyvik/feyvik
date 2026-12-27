/** @format */

import { Link } from "react-router-dom";
import { EMAIL, SOCIALS } from "../data/profile";
import logoWhite from "../assets/web/logo-white.avif";


const Footer = () => (
  <footer className="site-footer">
    <div className="container-x">
      <div className="site-footer__top">
        <div className="site-footer__brand">
          <p className="site-footer__wordmark">
            <Link to="/" className="site-header__logon" aria-label="Feyvik, home">
              <img src={logoWhite} alt="Feyvik" width={320} height={52} />
            </Link>
          </p>
          <p>
            Frontend engineer (React & Angular) and educator — building for the
            web and for the next generation of African developers.
          </p>
        </div>

        <div className="site-footer__col">
          <p className="site-footer__heading">Explore</p>
          <Link to="/work">Development work</Link>
          <Link to="/brand">Brand work</Link>
          <Link to="/profile">Profile</Link>
          <a href={`mailto:${EMAIL}`}>Contact</a>
        </div>

        <div className="site-footer__col">
          <p className="site-footer__heading">Connect</p>
          {SOCIALS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>

      <div className="site-footer__bottom">
        <p suppressHydrationWarning>© {new Date().getFullYear()} Favour Vivian · Feyvik</p>
        <p>React · Angular · Community</p>
      </div>
    </div>
  </footer>
);

export default Footer;
