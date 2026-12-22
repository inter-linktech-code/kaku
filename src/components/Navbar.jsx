
import { useState } from "react";
import {
  ChevronDown,
  Menu,
  X,
  ArrowUpRight,
  MessageCircle,
} from "lucide-react";

import "./Navbar.css";
import kakuLogo from "../assets/kaku-logo.png";

const navigation = [
  { label: "Home", href: "#home" },
  {
    label: "Safaris",
    href: "#safaris",
    children: [
      { label: "Queen Elizabeth Safari", href: "#safaris" },
      { label: "Murchison Falls Safari", href: "#safaris" },
      { label: "Uganda Wildlife Safaris", href: "#safaris" },
    ],
  },
  {
    label: "Day Trips",
    href: "#experiences",
    children: [
      { label: "Sempaya Hot Springs", href: "#experiences" },
      { label: "Fort Portal Crater Lakes", href: "#experiences" },
    ],
  },
  {
    label: "Destinations",
    href: "#destinations",
    children: [
      { label: "Queen Elizabeth National Park", href: "#destinations" },
      { label: "Murchison Falls", href: "#destinations" },
      { label: "Fort Portal", href: "#destinations" },
    ],
  },
  { label: "Experiences", href: "#experiences" },
  { label: "About Us", href: "#about" },
  { label: "Travel Guide", href: "#travel-guide" },
  { label: "Contact", href: "#contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="kaku-header">
      <div className="kaku-nav-inner">
        <a
          href="#home"
          className="kaku-logo"
          onClick={closeMenu}
          aria-label="KAKU Tours and Travel home"
        >
          <img
            src={kakuLogo}
            alt="KAKU Tours and Travel"
            className="kaku-logo-image"
          />
        </a>

        <button
          className="kaku-mobile-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

        <nav className={`kaku-navigation ${menuOpen ? "is-open" : ""}`}>
          {navigation.map((item, index) => (
            <div className="kaku-nav-item" key={item.label}>
              <a
                href={item.href}
                className={`kaku-nav-link ${index === 0 ? "active" : ""}`}
                onClick={closeMenu}
              >
                {item.label}
                {item.children && <ChevronDown size={14} />}
              </a>

              {item.children && (
                <div className="kaku-dropdown">
                  {item.children.map((child) => (
                    <a
                      href={child.href}
                      key={child.label}
                      onClick={closeMenu}
                    >
                      {child.label}
                      <ArrowUpRight size={14} />
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="kaku-nav-actions">
          <a
            className="kaku-whatsapp"
            href="https://wa.me/256784344079"
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={21} />
            <span>+256 784 344079</span>
          </a>

          <a
            href="#contact"
            className="kaku-book-button"
            onClick={closeMenu}
          >
            Book Now <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
