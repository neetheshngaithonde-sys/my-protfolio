import { Link } from "react-router-dom";
import { ArrowRight, Github, Linkedin, Mail, MapPin, Terminal } from "lucide-react";
import "./Home.css";

function Home() {
  return (
    <div className="home-page-wrapper">
      {/* Hero / Home Only Section */}
      <section className="hero-section">
        <div className="container hero-container">
          <div className="hero-content animate-fade-in">
            <div className="status-badge">
              <span className="status-indicator">●</span>
              <span>Available for Full Stack Opportunities</span>
            </div>

            <h1 className="hero-title">
              Neethesh N Gaitonde
            </h1>

            <h2 className="hero-subtitle">
              Full Stack Software Developer & MSc Student at Jain University
            </h2>

            <p className="hero-description">
              Software engineer specializing in building full-stack applications with <strong>React.js, TypeScript, Node.js, Express, Python (FastAPI), MongoDB,</strong> and <strong>MySQL</strong>. Former Full Stack Developer Intern at <strong>Xtin Capital</strong>.
            </p>

            <div className="hero-actions">
              <Link to="/project" className="btn btn-primary">
                <span>View Projects</span>
                <ArrowRight size={17} />
              </Link>
              <Link to="/contact" className="btn btn-outline">
                <span>Contact Me</span>
              </Link>
            </div>

            <div className="social-row">
              <div className="location-pill">
                <MapPin size={14} />
                <span>Bengaluru, Karnataka</span>
              </div>
              <div className="social-links">
                <a 
                  href="https://github.com/neetheshngaithonde-sys" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="hero-social-link" 
                  aria-label="GitHub Profile"
                  title="GitHub: neetheshngaithonde-sys"
                >
                  <Github size={18} />
                </a>
                <a 
                  href="https://www.linkedin.com/in/neethesh-n-gaitonde-407b27265" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="hero-social-link" 
                  aria-label="LinkedIn Profile"
                  title="LinkedIn Profile"
                >
                  <Linkedin size={18} />
                </a>
                <a 
                  href="mailto:neetheshneethesh660@gmail.com" 
                  className="hero-social-link" 
                  aria-label="Email"
                  title="Email: neetheshneethesh660@gmail.com"
                >
                  <Mail size={18} />
                </a>
              </div>
            </div>
          </div>

          {/* Clean Terminal Showcase */}
          <div className="hero-visual">
            <div className="code-window glass-card">
              <div className="window-header">
                <div className="window-dots">
                  <span className="dot red"></span>
                  <span className="dot yellow"></span>
                  <span className="dot green"></span>
                </div>
                <div className="window-title">
                  <Terminal size={14} />
                  <span>developer.ts</span>
                </div>
              </div>

              <div className="window-body">
                <pre className="code-block">
                  <code>
                    <span className="keyword">interface</span> <span className="type">Developer</span> &#123;<br/>
                    &nbsp;&nbsp;<span className="property">name</span>: <span className="type">string</span>;<br/>
                    &nbsp;&nbsp;<span className="property">degree</span>: <span className="type">string</span>;<br/>
                    &nbsp;&nbsp;<span className="property">experience</span>: <span className="type">string</span>;<br/>
                    &nbsp;&nbsp;<span className="property">skills</span>: <span className="type">string</span>[];<br/>
                    &#125;<br/><br/>
                    <span className="keyword">const</span> <span className="variable">neethesh</span>: <span className="type">Developer</span> = &#123;<br/>
                    &nbsp;&nbsp;<span className="property">name</span>: <span className="string">"Neethesh N Gaitonde"</span>,<br/>
                    &nbsp;&nbsp;<span className="property">degree</span>: <span className="string">"MSc Full Stack (CGPA 8.37)"</span>,<br/>
                    &nbsp;&nbsp;<span className="property">experience</span>: <span className="string">"Full Stack Intern @ Xtin Capital"</span>,<br/>
                    &nbsp;&nbsp;<span className="property">skills</span>: [<span className="string">"React"</span>, <span className="string">"TypeScript"</span>, <span className="string">"FastAPI"</span>, <span className="string">"Node"</span>]<br/>
                    &#125;;
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
