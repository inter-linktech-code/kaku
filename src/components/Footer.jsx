
import {
  ArrowUpRight,
  MapPin,
  Mail,
  Phone,
  Camera,
  MessageCircle,
  Globe2,
} from "lucide-react";

import "./Footer.css";
import kakuLogo from "../assets/kaku-logo.png";

const footerLinks = [
  ["Home", "#home"],
  ["About Us", "#about"],
  ["Safaris", "#safaris"],
  ["Day Trips", "#day-trips"],
  ["Destinations", "#destinations"],
  ["Experiences", "#experiences"],
  ["Travel Guide", "#travel-guide"],
  ["Contact", "#contact"],
];

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-main">

          {/* BRAND */}
          <div className="footer-brand-column">
            <a className="footer-brand" href="#home">
              <img
                src={kakuLogo}
                alt="KAKU Tours and Travel"
                className="footer-logo-image"
              />
            </a>

            <p>
              Discover Uganda through extraordinary landscapes, remarkable
              wildlife and meaningful travel experiences.
            </p>

            <div className="footer-socials">
              <a href="#contact" aria-label="Social media">
                <Camera size={17} />
              </a>

              <a href="#contact" aria-label="Contact KAKU">
                <MessageCircle size={17} />
              </a>

              <a href="#contact" aria-label="Website">
                <Globe2 size={17} />
              </a>
            </div>
          </div>

          {/* EXPLORE LINKS */}
          <div className="footer-links-column">
            <h3>EXPLORE</h3>

            <ul>
              {footerLinks.map(([name, href]) => (
                <li key={name}>
                  <a href={href}>
                    {name} <ArrowUpRight size={12} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT */}
          <div className="footer-contact-column">
            <h3>GET IN TOUCH</h3>

            <p className="footer-contact-item">
              <MapPin size={17} />
              <span>Fort Portal, Western Uganda</span>
            </p>

            <p className="footer-contact-item">
              <Mail size={17} />
              <span>Contact details to be confirmed</span>
            </p>

            <p className="footer-contact-item">
              <Phone size={17} />
              <a href="tel:+256784344079">
                +256 784 344079
              </a>
            </p>

            <a
              className="footer-contact-link"
              href="https://wa.me/256784344079"
              target="_blank"
              rel="noopener noreferrer"
            >
              Make an enquiry <ArrowUpRight size={15} />
            </a>
          </div>

        </div>

        {/* FOOTER BOTTOM */}
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} KAKU TOURS AND TRAVEL. All rights
            reserved.
          </p>

          <span>EXPLORE · DISCOVER · EXPERIENCE</span>

          <p className="footer-credit">
            Powered by{" "}
            <a
              href="https://inter-linktech.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              INTER-LINK TECH
              <ArrowUpRight size={12} />
            </a>
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
