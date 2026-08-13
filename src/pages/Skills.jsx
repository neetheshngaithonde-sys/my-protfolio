import { Code2, Layout, Server, Database, Wrench, HeartHandshake, CheckCircle } from "lucide-react";
import "./Skills.css";

function Skills() {
  const technicalCategories = [
    {
      title: "Languages",
      icon: <Code2 size={22} />,
      skills: ["JavaScript", "TypeScript", "Python", "Java (Basics)"],
    },
    {
      title: "Frontend Development",
      icon: <Layout size={22} />,
      skills: ["HTML", "CSS", "React.js", "Responsive Design"],
    },
    {
      title: "Backend Services",
      icon: <Server size={22} />,
      skills: ["Node.js", "Express.js", "FastAPI", "REST APIs"],
    },
    {
      title: "Databases & BaaS",
      icon: <Database size={22} />,
      skills: ["MongoDB", "MySQL", "Supabase"],
    },
    {
      title: "Developer Tools",
      icon: <Wrench size={22} />,
      skills: ["Git", "GitHub", "VS Code", "Postman", "Vite", "JWT"],
    },
    {
      title: "Soft Skills & Leadership",
      icon: <HeartHandshake size={22} />,
      skills: ["Problem Solving", "Team Collaboration", "Communication", "Fast Learner", "Adaptability", "Time Management"],
    },
  ];

  return (
    <section className="skills-section">
      <div className="container">
        <div className="section-title-wrapper">
          <span className="section-tag">Capabilities</span>
          <h2 className="section-title">Technical & Professional Skills</h2>
          <p className="section-subtitle">
            A comprehensive inventory of programming languages, libraries, frameworks, tools, and professional competencies.
          </p>
        </div>

        <div className="skills-grid">
          {technicalCategories.map((cat, idx) => (
            <div key={idx} className="skill-category-card glass-card">
              <div className="category-header">
                <div className="category-icon-box">
                  {cat.icon}
                </div>
                <h3 className="category-title">{cat.title}</h3>
              </div>

              <div className="skills-badges-wrapper">
                {cat.skills.map((skill, i) => (
                  <div key={i} className="skill-chip">
                    <CheckCircle size={14} className="chip-check" />
                    <span>{skill}</span>
                  </div>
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
