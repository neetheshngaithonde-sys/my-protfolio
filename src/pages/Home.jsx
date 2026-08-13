import { Link } from "react-router-dom";
import { ArrowRight, Github, Linkedin, Mail, MapPin, Code, Terminal, Server, Database } from "lucide-react";
import About from "./About";
import Skills from "./Skills";
import Project from "./Project";
import Experience from "../components/Experience";
import Certifications from "../components/Certifications";
import Contact from "./Contact";
import "./Home.css";

function Home() {
  return (
    <div className="home-page-wrapper">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-container">
          <div className="hero-content animate-fade-in">
            <div className="status-badge">
              <span className="pulse-dot"></span>
              <span>Open to Full Stack Engineering Roles</span>
            </div>

            <h1 className="hero-title">
              Hi, I'm <span className="hero-highlight">Neethesh N Gaitonde</span>
            </h1>

            <h2 className="hero-subtitle">
              Full Stack Developer | MSc Student at Jain University
            </h2>

            <p className="hero-description">
              Motivated software engineer with experience building web applications using <strong>React.js, Node.js, Express.js, FastAPI, Python, TypeScript, MongoDB,</strong> and <strong>MySQL</strong>. Former Full Stack Intern at <strong>Xtin Capital</strong>.
            </p>

            <div className="hero-actions">
              <Link to="/project" className="btn btn-primary">
                <span>View My Work</span>
                <ArrowRight size={18} />
              </Link>
              <Link to="/contact" className="btn btn-outline">
                <span>Get In Touch</span>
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

          {/* Interactive Code Window */}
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
                  <span>NeetheshResume.json</span>
                </div>
              </div>

              <div className="window-body">
                <pre className="code-block">
                  <code>
                    <span className="keyword">const</span> <span className="variable">developer</span> = &#123;<br/>
                    &nbsp;&nbsp;<span className="property">name</span>: <span className="string">'Neethesh N Gaitonde'</span>,<br/>
                    &nbsp;&nbsp;<span className="property">education</span>: <span className="string">'MSc Full Stack Dev (CGPA 8.37)'</span>,<br/>
                    &nbsp;&nbsp;<span className="property">recentRole</span>: <span className="string">'Full Stack Intern @ Xtin Capital'</span>,<br/>
                    &nbsp;&nbsp;<span className="property">techStack</span>: [<br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;<span className="string">'React'</span>, <span className="string">'TypeScript'</span>, <span className="string">'Node.js'</span>,<br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;<span className="string">'FastAPI'</span>, <span className="string">'MongoDB'</span>, <span className="string">'Supabase'</span><br/>
                    &nbsp;&nbsp;],<br/>
                    &nbsp;&nbsp;<span className="property">location</span>: <span className="string">'Bengaluru, India'</span><br/>
                    &#125;;<br/><br/>
                    <span className="comment">// AI & RAG document processing + E-Commerce solutions</span><br/>
                    <span className="function">console</span>.<span className="method">log</span>(<span className="string">"Ready to create impact!"</span>);
                  </code>
                </pre>
              </div>

              <div className="floating-tech-badges">
                <div className="tech-badge badge-1">
                  <Code size={14} />
                  <span>React & TS</span>
                </div>
                <div className="tech-badge badge-2">
                  <Server size={14} />
                  <span>Node & FastAPI</span>
                </div>
                <div className="tech-badge badge-3">
                  <Database size={14} />
                  <span>MongoDB & Supabase</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Embedded Sub-sections */}
      <About />
      <Skills />
      <Project />
      <Experience />
      <Certifications />
      <Contact />
    </div>
  );
}

export default Home;
