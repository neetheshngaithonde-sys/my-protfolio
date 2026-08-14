import { ExternalLink, Github, FolderGit2 } from "lucide-react";
import "./Project.css";

function Project() {
  const projects = [
    {
      title: "QuickMart",
      subtitle: "Full Stack E-Commerce Platform",
      description:
        "An e-commerce application engineered to help local businesses manage product catalogs, inventory, and customer orders. Built with secure user authentication, shopping cart, order workflow, and admin control panel.",
      technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Vite", "JWT"],
      github: "https://github.com/neetheshngaithonde-sys",
      live: "#",
      highlights: [
        "User Auth & JWT Session Tokens",
        "Cart Workflow & Order Management",
        "Admin Dashboard & Inventory Control",
        "REST API Architecture with MongoDB"
      ]
    },
    {
      title: "Job Portal",
      subtitle: "Recruitment & Employment Manager",
      description:
        "A recruitment platform for posting employment listings and tracking candidate applications efficiently.",
      technologies: ["HTML", "CSS", "JavaScript", "Node.js", "MySQL"],
      github: "https://github.com/neetheshngaithonde-sys",
      live: "#",
      highlights: [
        "Recruiter Job Posting & Filtering",
        "Relational Database Design in MySQL",
        "Express Backend & REST Services"
      ]
    },
    {
      title: "My Portfolio",
      subtitle: "Personal Software Developer Website",
      description:
        "A modern, responsive personal developer portfolio built with React and Vite showcasing projects, internship experience, skills, and academic background.",
      technologies: ["React.js", "Vite", "Vanilla CSS", "JavaScript"],
      github: "https://github.com/neetheshngaithonde-sys/my-protfolio",
      live: "https://my-protfolio-chi-three.vercel.app",
      highlights: [
        "Minimalist Dark Mode Design",
        "Responsive Layout across Desktop & Mobile",
        "Multi-page Routing & Smooth Scrolling"
      ]
    },
  ];

  return (
    <section className="projects-section">
      <div className="container">
        <div className="section-title-wrapper">
          <span className="section-tag">Featured Work</span>
          <h2 className="section-title">Projects</h2>
          <p className="section-subtitle">
            Web applications built during internships, academic coursework, and personal development.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, idx) => (
            <div key={idx} className="project-card glass-card">
              <div className="project-card-header">
                <div className="project-folder-icon">
                  <FolderGit2 size={20} />
                </div>
                <div className="project-links">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="project-link-btn"
                      aria-label="GitHub Repository"
                      title="GitHub Code"
                    >
                      <Github size={16} />
                    </a>
                  )}
                  {project.live && project.live !== "#" && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="project-link-btn highlight"
                      aria-label="Live Demo"
                      title="Live Demo"
                    >
                      <ExternalLink size={16} />
                    </a>
                  )}
                </div>
              </div>

              <h3 className="project-title">{project.title}</h3>
              <h4 className="project-subtitle">{project.subtitle}</h4>
              <p className="project-description">{project.description}</p>

              <ul className="project-highlights-list">
                {project.highlights.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>

              <div className="project-tech-stack">
                {project.technologies.map((tech, i) => (
                  <span key={i} className="tech-tag">
                    {tech}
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

export default Project;
