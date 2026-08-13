import { useState } from "react";
import { Mail, Phone, MapPin, Send, Github, Linkedin, CheckCircle2, MessageSquare } from "lucide-react";
import "./Contact.css";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Message:", message);
    setSubmitted(true);
  }

  return (
    <section className="contact-section">
      <div className="container">
        <div className="section-title-wrapper">
          <span className="section-tag">Get In Touch</span>
          <h2 className="section-title">Contact Me</h2>
          <p className="section-subtitle">
            Interested in full stack engineering opportunities, internships, or web development projects? Let's connect!
          </p>
        </div>

        <div className="contact-layout-grid">
          {/* Contact Information */}
          <div className="contact-info-column">
            <div className="contact-info-card glass-card">
              <h3 className="info-title">Let's build something extraordinary</h3>
              <p className="info-desc">
                Feel free to reach out via email, phone, or LinkedIn. I am always open to discussing new software development opportunities.
              </p>

              <div className="contact-methods">
                <div className="contact-method-item">
                  <div className="method-icon-box">
                    <Mail size={20} />
                  </div>
                  <div>
                    <span className="method-label">Email</span>
                    <a href="mailto:neetheshneethesh660@gmail.com" className="method-value">
                      neetheshneethesh660@gmail.com
                    </a>
                  </div>
                </div>

                <div className="contact-method-item">
                  <div className="method-icon-box">
                    <Phone size={20} />
                  </div>
                  <div>
                    <span className="method-label">Phone</span>
                    <a href="tel:+918310852742" className="method-value">
                      +91 8310852742
                    </a>
                  </div>
                </div>

                <div className="contact-method-item">
                  <div className="method-icon-box">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <span className="method-label">Location</span>
                    <span className="method-value">Bengaluru, Karnataka, India</span>
                  </div>
                </div>
              </div>

              <div className="social-connect-box">
                <h4 className="social-heading">Online Profiles</h4>
                <div className="social-row-btns">
                  <a
                    href="https://github.com/neetheshngaithonde-sys"
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline btn-social-contact"
                  >
                    <Github size={18} />
                    <span>GitHub Profile</span>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/neethesh-n-gaitonde-407b27265"
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline btn-social-contact"
                  >
                    <Linkedin size={18} />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form-column">
            <div className="contact-form-card glass-card">
              {submitted ? (
                <div className="success-banner">
                  <div className="success-icon">
                    <CheckCircle2 size={48} />
                  </div>
                  <h3>Message Sent Successfully!</h3>
                  <p>Thank you for reaching out, {name}. I will get back to you as soon as possible.</p>
                  <button
                    className="btn btn-outline"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setEmail("");
                      setMessage("");
                    }}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form">
                  <h3 className="form-title">
                    <MessageSquare size={20} className="form-title-icon" />
                    <span>Send a Message</span>
                  </h3>

                  <div className="form-group">
                    <label htmlFor="name">Your Name</label>
                    <input
                      type="text"
                      id="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. John Doe"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Your Email</label>
                    <input
                      type="email"
                      id="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. john@example.com"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">Your Message</label>
                    <textarea
                      id="message"
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your message here..."
                      required
                    ></textarea>
                  </div>

                  <button type="submit" className="btn btn-primary submit-btn">
                    <span>Send Message</span>
                    <Send size={18} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
