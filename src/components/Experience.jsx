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
      description: "Developed end-to-end features for web applications using modern full-stack tech, AI document processing workflows, and cloud databases.",
      highlights: [
        "Developed and maintained web application features using React.js, FastAPI, Python, and TypeScript",
        "Built and integrated REST APIs to enable seamless communication between frontend and backend systems",
        "Worked with Supabase for authentication, database management, and backend services",
        "Implemented RAG (Retrieval-Augmented Generation) and PDF processing to support AI-powered financial document analysis",
        "Used Git & GitHub for version control and collaborated with the development team in an agile environment",
        "Improved application performance by debugging, testing, and integrating frontend and backend components"
      ]
    },
    {
      title: "IEEE Student Member",
      type: "Activities & Leadership",
      company: "Jain (Deemed-to-be University)",
      period: "2026 - 2027",
      location: "Bengaluru, India",
      description: "Active contributor and event organizer for university IEEE technical initiatives and workshops.",
      highlights: [
        "Assisted in organizing and coordinating IEEE technical events, workshops, and seminars",
        "Prepared event reports and maintained documentation for IEEE activities",
        "Managed crowd coordination to ensure smooth execution of university events",
        "Collaborated with faculty members and student volunteers to successfully plan and conduct events"
      ]
    }
  ];

  return (
    <section className="experience-section">
      <div className="container">
        <div className="section-title-wrapper">
          <span className="section-tag">Career & Activities</span>
          <h2 className="section-title">Work Experience & Leadership</h2>
          <p className="section-subtitle">
            Hands-on professional developer internship experience and active university leadership roles.
          </p>
        </div>

        <div className="timeline-container">
          {experiences.map((item, idx) => (
            <div key={idx} className="timeline-item glass-card">
              <div className="timeline-badge">
                {item.type === "Internship" ? <Briefcase size={20} /> : <Users size={20} />}
              </div>

              <div className="timeline-header">
                <div>
                  <h3 className="item-title">{item.title}</h3>
                  <h4 className="item-subtitle">{item.company}</h4>
                </div>
                <div className="item-meta">
                  <span className="meta-pill"><Calendar size={14} /> {item.period}</span>
                  <span className="meta-pill"><MapPin size={14} /> {item.location}</span>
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
