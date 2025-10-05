
import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

// Scrolling note styles
const noteStyle = {
  width: "100vw",
  background: "#fff",
  padding: "0",
  margin: "0",
  position: "fixed",
  top: 0,
  left: 0,
  zIndex: 200,
  overflow: "hidden",
  height: "32px",
  display: "flex",
  alignItems: "center",
  borderBottom: "1px solid #ffeaea"
};

const scrollTextStyle = {
  color: "#FFBF00",
  fontWeight: 600,
  fontSize: "1em",
  whiteSpace: "nowrap",
  display: "inline-block",
  animation: "scroll-left 12s linear infinite"
};

// Add keyframes for scrolling
const styleSheet = document.createElement("style");
styleSheet.innerText = `@keyframes scroll-left { 0% { transform: translateX(100vw); } 100% { transform: translateX(-100%); } }`;
document.head.appendChild(styleSheet);


const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Contact", path: "/contact" },
];


// Section scroll targets for single page navigation
const secondaryLinks = [
  { name: "How it works", scrollTo: "how-it-works" },
  { name: "Offerings", scrollTo: "what-we-offer" },
  { name: "City", isDropdown: true },
  { name: "Furniture", path: "/furniture" }, // keep as route if needed
  { name: "Portfolio", scrollTo: "design-gallery" },
];


export default function Navbar() {
  const location = useLocation();

  // Smooth scroll to section by id
  const handleScroll = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Dropdown state for City
  const [cityOpen, setCityOpen] = React.useState(false);

  return (
    <>
      {/* Scrolling Note */}
      <div style={noteStyle}>
        <span style={scrollTextStyle}>Welcome to our world</span>
      </div>

      {/* Main Navbar (no logo) */}
      <nav className="navbar" style={{ top: 32 }}>
        <input type="checkbox" id="navbar-toggle" className="navbar-toggle" />
        <label htmlFor="navbar-toggle" className="navbar-hamburger">
          <span></span>
          <span></span>
          <span></span>
        </label>
        <div style={{ flex: 1 }} />
        <ul className="navbar-links" style={{ marginLeft: 'auto' }}>
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link
                to={link.path}
                className={location.pathname === link.path ? "active" : ""}
                style={{ color: '#FFBF00', fontWeight: 500, fontSize: '1em', position: 'relative', background: 'none', border: 'none' }}
              >
                {link.name}
              </Link>
            </li>
          ))}
          <li>
            {/* <Link to="/request-quote" className="navbar-quote-btn">
              Request Quote
            </Link> */}
          </li>
        </ul>
      </nav>

      {/* Secondary Navbar with logo left and new links right */}
      <nav className="navbar secondary-navbar" style={{ top: 104, height: 56, background: '#f7f7f7', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
        <div className="navbar-logo" style={{ display: 'flex', alignItems: 'center', borderColor: 'white', color: '#FFBF00', fontSize: '1.1em', marginRight: 32, padding: 0 }}>
          <div style={{ width: 56, height: 56, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: 12 }}>
              <Link to="/" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})} style={{ display: 'flex', alignItems: 'center' }}>
                <img src="/GallaryImages/imageLogo.png" alt="Logo" style={{ width: 76, height: 60, objectFit: 'cover', objectPosition: 'center', display: 'block', border: 'none', boxShadow: 'none' }} />
              </Link>
          </div>
        </div>
        <ul className="navbar-links secondary-links" style={{ gap: '1.5rem' }}>
          {secondaryLinks.map((link) => (
            <li key={link.name} style={{ position: 'relative' }}>
              {link.scrollTo ? (
                <button
                  className="navbar-link-btn"
                  style={{ color: '#FFBF00', fontWeight: 500, fontSize: '1em', background: 'none', border: 'none', cursor: 'pointer' }}
                  onClick={() => handleScroll(link.scrollTo)}
                >
                  {link.name}
                </button>
              ) : link.isDropdown ? (
                <div style={{ position: 'relative' }}>
                  <button
                    className="navbar-link-btn"
                    style={{ color: '#FFBF00', fontWeight: 500, fontSize: '1em', background: 'none', border: 'none', cursor: 'pointer' }}
                    onClick={() => setCityOpen((open) => !open)}
                  >
                    {link.name} ▼
                  </button>
                  {cityOpen && (
                    <ul className="navbar-dropdown" style={{ position: 'absolute', top: '2.2em', left: 0, background: '#fff', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', borderRadius: 6, minWidth: 120, zIndex: 10, padding: 0, margin: 0 }}>
                      <li style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                        <button
                          style={{ width: '100%', background: 'none', border: 'none', color: '#FFBF00', fontWeight: 500, fontSize: '1em', padding: '0.7em 1.2em', textAlign: 'left', cursor: 'pointer' }}
                          onClick={() => setCityOpen(false)}
                        >
                          Bengaluru
                        </button>
                      </li>
                    </ul>
                  )}
                </div>
              ) : (
                <Link
                  to={link.path}
                  className={location.pathname === link.path ? "active" : ""}
                  style={{ color: '#FFBF00', fontWeight: 500, fontSize: '1em' }}
                >
                  {link.name}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
