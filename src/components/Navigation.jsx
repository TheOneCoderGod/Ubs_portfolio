import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const links = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Projects', path: '/projects' },
    { name: 'Contact', path: '/contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <>
      <nav className={`main-nav ${scrolled ? 'scrolled' : ''}`}>
        <Link to="/" className="nav-logo">
          US<span className="logo-dot">.</span>
        </Link>

        {/* Desktop Menu */}
        <div className="desktop-menu">
          {links.map(link => (
            <Link
              key={link.path}
              to={link.path}
              className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button
          className="mobile-toggle"
          onClick={toggleMenu}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          <span className={`hamburger ${isOpen ? 'open' : ''}`}>
            <span></span>
            <span></span>
          </span>
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className="mobile-menu-content"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              {links.map((link, index) => (
                <motion.div
                  key={link.path}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.15 + (index * 0.08) }}
                >
                  <Link
                    to={link.path}
                    className={`mobile-link ${location.pathname === link.path ? 'active' : ''}`}
                  >
                    <span className="mobile-link-number">0{index + 1}</span>
                    <span className="mobile-link-text">{link.name}</span>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .main-nav {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          padding: 1.5rem 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          z-index: 100;
          transition: all 0.3s ease;
        }

        .main-nav.scrolled {
          padding: 1rem 2rem;
          background: rgba(235, 223, 202, 0.9);
          backdrop-filter: blur(10px);
        }

        .nav-logo {
          font-family: var(--font-serif);
          font-size: 1.75rem;
          font-weight: 600;
          letter-spacing: -1px;
          z-index: 101;
        }

        .logo-dot {
          color: var(--accent);
        }

        .desktop-menu {
          display: flex;
          gap: 2.5rem;
        }

        .nav-link {
          font-family: var(--font-sans);
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          opacity: 0.6;
          transition: opacity 0.3s ease;
          position: relative;
        }

        .nav-link:hover,
        .nav-link.active {
          opacity: 1;
        }

        .nav-link.active::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 100%;
          height: 1px;
          background: currentColor;
        }

        .mobile-toggle {
          display: none;
          background: none;
          border: none;
          padding: 0.5rem;
          z-index: 101;
        }

        .hamburger {
          display: block;
          width: 24px;
          height: 14px;
          position: relative;
        }

        .hamburger span {
          display: block;
          width: 100%;
          height: 2px;
          background: var(--text-primary);
          position: absolute;
          left: 0;
          transition: all 0.3s ease;
        }

        .hamburger span:first-child {
          top: 0;
        }

        .hamburger span:last-child {
          bottom: 0;
        }

        .hamburger.open span:first-child {
          top: 6px;
          transform: rotate(45deg);
        }

        .hamburger.open span:last-child {
          bottom: 6px;
          transform: rotate(-45deg);
        }

        .mobile-menu {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: var(--bg-color);
          z-index: 99;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .mobile-menu-content {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .mobile-link {
          display: flex;
          align-items: baseline;
          gap: 1.5rem;
          text-decoration: none;
        }

        .mobile-link-number {
          font-family: var(--font-sans);
          font-size: 0.85rem;
          color: var(--accent);
        }

        .mobile-link-text {
          font-family: var(--font-serif);
          font-size: clamp(2.5rem, 8vw, 4rem);
          transition: opacity 0.3s ease;
        }

        .mobile-link:hover .mobile-link-text,
        .mobile-link.active .mobile-link-text {
          opacity: 0.6;
        }

        @media (max-width: 768px) {
          .main-nav {
            padding: 1.25rem 1.25rem;
          }

          .main-nav.scrolled {
            padding: 1rem 1.25rem;
          }

          .desktop-menu {
            display: none;
          }

          .mobile-toggle {
            display: block;
          }
        }
      `}</style>
    </>
  );
};

export default Navigation;
