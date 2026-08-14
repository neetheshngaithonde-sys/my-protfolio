import { GraduationCap, Code, Zap, Users, BookOpen } from "lucide-react";
import Experience from "../components/Experience";
import Certifications from "../components/Certifications";
import "./About.css";

function About() {
  const stats = [
    { label: "MSc CGPA", value: "8.37" },
    { label: "BBA CGPA", value: "8.65 / 10" },
    { label: "Full Stack Intern", value: "Xtin Capital" },
    { label: "IEEE Member", value: "Jain Univ" },
  ];

  const educationList = [
    {
      degree: "Master of Science (M.Sc.) – Full Stack Development",
      institution: "Jain (Deemed-to-be University)",
      location: "Bengaluru, Karnataka",
      period: "August, 2025 - Mar 2027",
      cgpa: "8.369 CGPA",
      coursework: "Full Stack Development, Data Structures, Database Management Systems, Web Technologies, Software Engineering."
    },
    {
      degree: "Bachelor of Business Administration (BBA)",
      institution: "Jain College (Affiliated to Bengaluru City University)",
      location: "Bengaluru, Karnataka",
      period: "Sep, 2022 - June 2025",
      cgpa: "8.65 / 10 CGPA",
      coursework: "Business Management, Marketing Management, Financial Management, Human Resource Management."
    }
  ];

  const highlights = [
    {
      icon: <Code size={20} />,
      title: "Web Application Development",
      description: "Building responsive frontend applications in React.js & TypeScript, paired with REST APIs built in Node.js, Express, and Python FastAPI."
    },
    {
      icon: <Zap size={20} />,
      title: "AI & RAG Pipelines",
      description: "Implemented Retrieval-Augmented Generation (RAG) and PDF document parsing for financial analysis during internship at Xtin Capital."
    },
    {
      icon: <Users size={20} />,
      title: "IEEE Event Leadership",
      description: "Coordinating technical workshops, seminars, event documentation, and student collaboration as an active IEEE Student Member."
    }
  ];

  return (
    <div className="about-page-wrapper">
      <section className="about-section">
        <div className="container">
          <div className="section-title-wrapper">
            <span className="section-tag">About Me</span>
            <h2 className="section-title">Background & Academic Profile</h2>
            <p className="section-subtitle">
              Overview of my software development experience, academic background, and technical leadership.
            </p>
          </div>

          <div className="about-content-grid">
            {/* Main Bio */}
            <div className="about-main-card glass-card">
              <div className="bio-badge">
                <GraduationCap size={16} />
                <span>Postgraduate Scholar • Jain University</span>
              </div>

              <h3 className="bio-heading">Software Developer with a Passion for Scalable Web Systems</h3>

              <p className="bio-text">
                Passionate and motivated <strong>MSc Full Stack Development student</strong> with a strong foundation in <strong>HTML, CSS, JavaScript, React.js, Node.js, Express.js, MongoDB, and MySQL</strong>.
              </p>
              <p className="bio-text">
                Experienced in developing full-stack web applications through academic coursework and internship projects. Quick learner with strong problem-solving abilities, eager to contribute to innovative engineering teams.
              </p>

              {/* Education List */}
              <div className="education-wrapper">
                <h4 className="edu-heading">
                  <BookOpen size={16} />
                  <span>Education</span>
                </h4>

                {educationList.map((edu, idx) => (
                  <div key={idx} className="edu-item">
                    <div className="edu-header">
                      <h5 className="edu-title">{edu.degree}</h5>
                      <span className="edu-badge">{edu.cgpa}</span>
                    </div>
                    <p className="edu-school">{edu.institution} • <span className="edu-date">{edu.period}</span></p>
                    <p className="edu-coursework"><strong>Relevant Coursework:</strong> {edu.coursework}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats & Highlights */}
            <div className="about-stats-column">
              <div className="stats-grid">
                {stats.map((stat, i) => (
                  <div key={i} className="stat-card glass-card">
                    <span className="stat-value">{stat.value}</span>
                    <span className="stat-label">{stat.label}</span>
                  </div>
                ))}
              </div>

              <div className="highlights-list">
                {highlights.map((item, idx) => (
                  <div key={idx} className="highlight-card glass-card">
                    <div className="highlight-icon">{item.icon}</div>
                    <div>
                      <h4 className="highlight-title">{item.title}</h4>
                      <p className="highlight-desc">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience & Certifications */}
      <Experience />
      <Certifications />
    </div>
  );
}

export default About;
