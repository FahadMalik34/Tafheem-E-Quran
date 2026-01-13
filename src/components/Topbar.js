import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { siteName } from '../data/siteData';

const Topbar = ({ whatsappLink }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="topbar">
      <div className="topbar-row">
        <Link className="logo" to="/" onClick={() => setMenuOpen(false)}>
          <img src={`${process.env.PUBLIC_URL}/images/titallogo.jpeg`} alt={siteName} />
        </Link>
        <button
          type="button"
          className="menu-toggle"
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className="menu-bar" />
          <span className="menu-bar" />
          <span className="menu-bar" />
        </button>
      </div>

      <nav className={`nav ${menuOpen ? 'is-open' : ''}`}>
        <NavLink to="/" onClick={() => setMenuOpen(false)} className={({ isActive }) => (isActive ? 'active' : '')}>
          Home
        </NavLink>
        <NavLink
          to="/courses"
          onClick={() => setMenuOpen(false)}
          className={({ isActive }) => (isActive ? 'active' : '')}
        >
          Courses
        </NavLink>
        <NavLink
          to="/about"
          onClick={() => setMenuOpen(false)}
          className={({ isActive }) => (isActive ? 'active' : '')}
        >
          About Us
        </NavLink>
        <NavLink
          to="/contact"
          onClick={() => setMenuOpen(false)}
          className={({ isActive }) => (isActive ? 'active' : '')}
        >
          Contact Us
        </NavLink>
      </nav>
    </header>
  );
};

export default Topbar;
