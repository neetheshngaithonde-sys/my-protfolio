import { Code2, Layout, Server, Database, Wrench, HeartHandshake } from "lucide-react";
import "./Skills.css";

function Skills() {
  const categories = [
    {
      title: "Languages",
      icon: <Code2 size={20} />,
      skills: ["JavaScript", "TypeScript", "Python", "Java (Basics)"],
    },
    {
      title: "Frontend",
      icon: <Layout size={20} />,
      skills: ["HTML", "CSS", "React.js", "Responsive UI"],
    },
    {
      title: "Backend",
      icon: <Server size={20} />,
      skills: ["Node.js", "Express.js", "FastAPI", "REST APIs"],
    },
    {
      title: "Databases & BaaS",
      icon: <Database size={20} />,
      skills: ["MongoDB", "MySQL", "Supabase"],
    },
    {
      title: "Developer Tools",
      icon: <Wrench size={20} />,
      skills: ["Git", "GitHub", "VS Code", "Postman", "Vite", "JWT"],
    },
    {
      title: "Professional & Soft Skills",
      icon: <HeartHandshake size={20} />,
      skills: ["Problem Solving", "Teamwork", "Communication", "Fast Learner", "Adaptability", "Time Management"],
    },
  ];

  return (
    <section className="skills-section">
      <div className="container">
        <div className="section-title-wrapper">
          <span className="section-tag">Skills & Tools</span>
          <h2 className="section-title">Technical Competencies</h2>
          <p className="section-subtitle">
            Languages, frameworks, databases, and software engineering tools I use daily.
          </p>
        </div>

        <div className="skills-grid">
          {categories.map((cat, idx) => (
            <div key={idx} className="skill-category-card glass-card">
              <div className="category-header">
                <div className="category-icon-box">
                  {cat.icon}
                </div>
                <h3 className="category-title">{cat.title}</h3>
              </div>

              <div className="skills-badges-wrapper">
                {cat.skills.map((skill, i) => (
                  <span key={i} className="skill-chip">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
