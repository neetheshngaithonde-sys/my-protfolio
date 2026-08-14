import { Briefcase, Users, Calendar, MapPin } from "lucide-react";
import "./Experience.css";

function Experience() {
  const experiences = [
    {
      title: "Full Stack Developer Intern",
      type: "Internship",
      company: "Xtin Capital",
      period: "May, 2026 - July, 2026",
      location: "Remote",
      description: "Developed features for web applications using React.js, FastAPI, Python, TypeScript, and Supabase.",
      highlights: [
        "Developed web application features using React.js, FastAPI, Python, and TypeScript",
        "Built REST APIs for communication between frontend and backend systems",
        "Worked with Supabase for authentication, database management, and backend services",
        "Implemented RAG (Retrieval-Augmented Generation) and PDF processing for AI-powered document analysis",
        "Collaborated with dev team using Git & GitHub in an agile workflow",
        "Improved application performance by debugging, testing, and component integration"
      ]
    },
    {
      title: "IEEE Student Member",
      type: "Leadership & Activities",
      company: "Jain (Deemed-to-be University)",
      period: "2026 - 2027",
      location: "Bengaluru, India",
      description: "Coordinating technical events, seminars, workshops, and student activities.",
      highlights: [
        "Assisted in organizing and coordinating IEEE technical events and seminars",
        "Prepared event reports and documentation for IEEE university activities",
        "Managed crowd coordination to ensure smooth execution of technical events",
        "Collaborated with faculty and student volunteers for event planning"
      ]
    }
  ];

  return (
    <section className="experience-section">
      <div className="container">
        <div className="section-title-wrapper">
          <span className="section-tag">Experience</span>
          <h2 className="section-title">Work Experience & Activities</h2>
          <p className="section-subtitle">
            Professional developer internship experience and university technical leadership roles.
          </p>
        </div>

        <div className="timeline-container">
          {experiences.map((item, idx) => (
            <div key={idx} className="timeline-item glass-card">
              <div className="timeline-header">
                <div>
                  <h3 className="item-title">{item.title}</h3>
                  <h4 className="item-subtitle">{item.company}</h4>
                </div>
                <div className="item-meta">
                  <span className="meta-pill"><Calendar size={13} /> {item.period}</span>
                  <span className="meta-pill"><MapPin size={13} /> {item.location}</span>
                </div>
              </div>

              <p className="item-description">{item.description}</p>

              <ul className="item-highlights">
                {item.highlights.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
