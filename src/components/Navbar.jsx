import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { goToHomeSection, homeUrl } from '../utils/sectionNav';
import './Navbar.css';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'blog', label: 'Blog' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeItem, setActiveItem] = useState('home');
  const location = useLocation();

  // Set the active link from scroll position (home page sections only)
  useEffect(() => {
    if (location.pathname !== '/') {
      return;
    }

    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (sections.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveItem(visible[0].target.id);
        }
      },
      {
        root: null,
        // Bias toward the section near the top of the viewport
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
    };
  }, [location.pathname]);

  // Land on a hash after a full navigation to home (e.g. from a blog post)
  useEffect(() => {
    if (location.pathname !== '/' || !location.hash) {
      return;
    }

    const id = location.hash.replace(/^#/, '');
    setActiveItem(id);
    const timeoutId = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 50);

    return () => window.clearTimeout(timeoutId);
  }, [location.pathname, location.hash]);

  const handleNavClick = (event, id) => {
    event.preventDefault();
    setIsOpen(false);
    setActiveItem(id);

    // On a blog post the home sections aren't in the DOM — force a real
    // navigation home. On the home page, scroll to the section.
    if (location.pathname !== '/') {
      window.location.assign(homeUrl(id));
      return;
    }

    goToHomeSection(id);
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className={`nav-menu ${isOpen ? 'open' : ''}`}>
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link ${activeItem === item.id ? 'active' : ''}`}
              onClick={(event) => handleNavClick(event, item.id)}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="nav-icons">
          <button
            type="button"
            className="icon-btn"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
