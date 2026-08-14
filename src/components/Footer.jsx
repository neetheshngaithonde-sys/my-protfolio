import { Link } from "react-router-dom";
import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";
import "./Footer.css";

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer-container">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <span className="logo-badge">NG</span>
              <span>Neethesh N Gaitonde</span>
            </Link>
            <p className="footer-bio">
              Full Stack Software Developer & MSc Student at Jain University. Building modern web applications in React.js, TypeScript, Node.js, Express, Python (FastAPI), MongoDB, and MySQL.
            </p>
          </div>

          <div className="footer-links-group">
            <h4 className="footer-heading">Navigation</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/skills">Skills & Tech</Link></li>
              <li><Link to="/project">Projects</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-socials-group">
            <h4 className="footer-heading">Connect</h4>
            <div className="social-icon-row">
              <a
                href="https://github.com/neetheshngaithonde-sys"
                target="_blank"
                rel="noreferrer"
                className="social-icon-btn"
                aria-label="GitHub Profile"
                title="GitHub"
              >
                <Github size={16} />
              </a>
              <a
                href="https://www.linkedin.com/in/neethesh-n-gaitonde-407b27265"
                target="_blank"
                rel="noreferrer"
                className="social-icon-btn"
                aria-label="LinkedIn Profile"
                title="LinkedIn"
              >
                <Linkedin size={16} />
              </a>
              <a
                href="mailto:neetheshneethesh660@gmail.com"
                className="social-icon-btn"
                aria-label="Send Email"
                title="Email"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Neethesh N Gaitonde. All rights reserved.</p>
          <button className="scroll-top-btn" onClick={scrollToTop} aria-label="Scroll to top">
            <span>Back to top</span>
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
