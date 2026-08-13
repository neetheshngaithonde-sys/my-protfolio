import { GraduationCap, Code, Zap, Users, BookOpen } from "lucide-react";
import "./About.css";

function About() {
  const stats = [
    { label: "MSc CGPA", value: "8.369" },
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
      icon: <Code size={22} />,
      title: "Modern Web Engineering",
      description: "Building responsive frontend UIs using React.js and TypeScript, paired with scalable REST APIs in Node.js, Express, and Python FastAPI."
    },
    {
      icon: <Zap size={22} />,
      title: "AI & Document RAG Workflows",
      description: "Hands-on experience implementing Retrieval-Augmented Generation (RAG) and PDF processing pipelines during internship at Xtin Capital."
    },
    {
      icon: <Users size={22} />,
      title: "IEEE Leadership & Activities",
      description: "IEEE Student Member coordinating university workshops, technical seminars, crowd coordination, and event documentation."
    }
  ];

  return (
    <section className="about-section">
      <div className="container">
        <div className="section-title-wrapper">
          <span className="section-tag">About Me</span>
          <h2 className="section-title">Background & Academic Profile</h2>
          <p className="section-subtitle">
            A comprehensive overview of my software engineering foundation, academic performance, and leadership experience.
          </p>
        </div>

        <div className="about-content-grid">
          {/* Main Bio Card */}
          <div className="about-main-card glass-card">
            <div className="bio-badge">
              <GraduationCap size={18} />
              <span>Postgraduate Scholar • Jain University</span>
            </div>

            <h3 className="bio-heading">Motivated Full Stack Developer with Strong Problem-Solving Foundation</h3>

            <p className="bio-text">
              Passionate and motivated <strong>MSc Full Stack Development student</strong> with a strong foundation in <strong>HTML, CSS, JavaScript, React.js, Node.js, Express.js, MongoDB, and MySQL</strong>.
            </p>
            <p className="bio-text">
              Experienced in developing full-stack web applications through academic and internship projects. Quick learner with strong problem-solving abilities, eager to contribute to innovative software development teams while continuously enhancing technical and professional skills.
            </p>

            {/* Education Timeline */}
            <div className="education-timeline-wrapper">
              <h4 className="edu-section-heading">
                <BookOpen size={18} />
                <span>Education Background</span>
              </h4>

              {educationList.map((edu, idx) => (
                <div key={idx} className="edu-card-item">
                  <div className="edu-header-row">
                    <h5 className="edu-degree-title">{edu.degree}</h5>
                    <span className="edu-cgpa-pill">{edu.cgpa}</span>
                  </div>
                  <p className="edu-institution-text">{edu.institution} • <span className="edu-date-text">{edu.period}</span></p>
                  <p className="edu-coursework-text"><strong>Relevant Coursework:</strong> {edu.coursework}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Stats & Highlights Column */}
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
  );
}

export default About;
