import React, { useState } from 'react';
import '../../static/Navbar.css';
import { site } from '../../content.ts';

const links = [
  { href: '#services', label: 'Services' },
  { href: '#process', label: 'How it works' },
  { href: '#about', label: 'About' },
];

const NavBar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <a className="navbar-brand" href="#top" onClick={() => setOpen(false)}>
          {site.name}
          <span className="navbar-brand-role">{site.role}</span>
        </a>

        <button
          type="button"
          className="navbar-toggle"
          aria-expanded={open}
          aria-controls="primary-nav"
          aria-label="Menu"
          onClick={() => setOpen(!open)}
        >
          <span className="navbar-toggle-bar" />
          <span className="navbar-toggle-bar" />
        </button>

        <nav
          id="primary-nav"
          className={`navbar-nav ${open ? 'is-open' : ''}`}
          aria-label="Primary"
        >
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={() => setOpen(false)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a className="navbar-cta" href="#contact" onClick={() => setOpen(false)}>
            Get a quote
          </a>
        </nav>
      </div>
    </header>
  );
};

export default NavBar;
