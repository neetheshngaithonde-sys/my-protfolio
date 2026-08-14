import { Award, CheckCircle } from "lucide-react";
import "./Certifications.css";

function Certifications() {
  const certifications = [
    {
      title: "Full Stack Developer Internship Certificate",
      issuer: "Xtin Capital",
      category: "Industry Experience",
      skills: ["React.js", "FastAPI", "Python", "TypeScript", "Supabase", "RAG AI"]
    },
    {
      title: "Building a Website with Node.js and Express.js",
      issuer: "LinkedIn Learning",
      category: "Backend Engineering",
      skills: ["Node.js", "Express.js", "REST APIs", "Middleware"]
    },
    {
      title: "JavaScript Certification",
      issuer: "GUVI",
      category: "Programming Core",
      skills: ["JavaScript ES6+", "DOM Manipulation", "Async/Await", "Data Structures"]
    },
    {
      title: "HTML & CSS Certification",
      issuer: "GUVI",
      category: "Web Fundamentals",
      skills: ["HTML5", "CSS3", "Flexbox & Grid", "Responsive Web Design"]
    },
    {
      title: "The Bits and Bytes of Computer Networking",
      issuer: "Google",
      category: "Infrastructure",
      skills: ["TCP/IP", "HTTP/HTTPS", "DNS & Routers", "Network Security"]
    },
    {
      title: "Fundamentals of Java Programming",
      issuer: "Coursera",
      category: "OOP Core",
      skills: ["Java Syntax", "OOP Concepts", "Data Types", "Algorithms"]
    }
  ];

  return (
    <section className="certifications-section">
      <div className="container">
        <div className="section-title-wrapper">
          <span className="section-tag">Credentials</span>
          <h2 className="section-title">Certifications</h2>
          <p className="section-subtitle">
            Certifications and technical training completed through Xtin Capital, Google, LinkedIn Learning, GUVI, and Coursera.
          </p>
        </div>

        <div className="certifications-grid">
          {certifications.map((cert, idx) => (
            <div key={idx} className="cert-card glass-card">
              <div className="cert-header">
                <div className="cert-icon-box">
                  <Award size={20} />
                </div>
                <span className="verified-badge">
                  <CheckCircle size={13} /> Verified
                </span>
              </div>

              <h3 className="cert-title">{cert.title}</h3>
              <p className="cert-issuer">Issued by <strong>{cert.issuer}</strong> • <span className="cert-category">{cert.category}</span></p>

              <div className="cert-skills-pills">
                {cert.skills.map((skill, i) => (
                  <span key={i} className="skill-pill">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certifications;
