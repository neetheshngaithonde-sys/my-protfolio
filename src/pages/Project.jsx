import { ExternalLink, Github, FolderGit2 } from "lucide-react";
import "./Project.css";

function Project() {
  const projects = [
    {
      title: "QuickMart",
      subtitle: "Full Stack E-Commerce Platform",
      description:
        "Developed QuickMart, a full-stack e-commerce platform that addresses real-world retail challenges by enabling local businesses to efficiently manage products, inventory, and customer orders while providing customers with a seamless online shopping experience.",
      technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Vite", "JWT"],
      github: "https://github.com/neetheshngaithonde-sys",
      live: "#",
      highlights: [
        "Secure User Authentication & JWT",
        "Shopping Cart & Order Management System",
        "Admin Dashboard for Product & Inventory Control",
        "REST API Integration with MongoDB Schema"
      ]
    },
    {
      title: "Job Portal",
      subtitle: "Employment & Recruitment Platform",
      description:
        "A web application for managing job listings and applications. Enables recruiters to post listings and applicants to submit candidate details efficiently.",
      technologies: ["HTML", "CSS", "JavaScript", "Node.js", "MySQL"],
      github: "https://github.com/neetheshngaithonde-sys",
      live: "#",
      highlights: [
        "Recruiter Job Posting & Candidate Applications",
        "Relational Database Schema Design in MySQL",
        "Responsive Client Interface with Express Backend"
      ]
    },
    {
      title: "My Portfolio",
      subtitle: "Modern Developer Portfolio",
      description:
        "A responsive personal portfolio website showcasing my full-stack projects, Xtin Capital internship experience, MSc education at Jain University, and technical certifications.",
      technologies: ["React.js", "Vite", "Vanilla CSS", "JavaScript"],
      github: "https://github.com/neetheshngaithonde-sys/my-protfolio",
      live: "https://my-protfolio-chi-three.vercel.app",
      highlights: [
        "Glassmorphism Dark Theme UI",
        "Fluid Responsiveness for Mobile, Tablet & Desktop",
        "Multi-Page Routing & Seamless Section Navigation"
      ]
    },
  ];

  return (
    <section className="projects-section">
      <div className="container">
        <div className="section-title-wrapper">
          <span className="section-tag">Portfolio Showcase</span>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            Full-stack web applications engineered to solve real-world problems with scalable architectures.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, idx) => (
            <div key={idx} className="project-card glass-card">
              <div className="project-card-header">
                <div className="project-folder-icon">
                  <FolderGit2 size={24} />
                </div>
                <div className="project-links">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="project-link-btn"
                      aria-label="GitHub Repository"
                      title="View GitHub Code"
                    >
                      <Github size={18} />
                    </a>
                  )}
                  {project.live && project.live !== "#" && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="project-link-btn highlight"
                      aria-label="Live Demo"
                      title="View Live Site"
                    >
                      <ExternalLink size={18} />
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
