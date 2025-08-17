// src/components/Contact/Contact.jsx
import { Mail, Phone, MapPin, Send } from "lucide-react";
import "./Contact.css";

function Contact() {
  return (
    <section id="contact" className="contact section">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-subtitle">
          Feel free to reach out for collaborations or just a friendly hello 👋
        </p>

        <div className="contact-content">
          {/* Contact Info */}
          <div className="contact-info">
            <div className="info-item">
              <Mail size={20} />
              <span>your.email@example.com</span>
            </div>
            <div className="info-item">
              <Phone size={20} />
              <span>+66 123-456-789</span>
            </div>
            <div className="info-item">
              <MapPin size={20} />
              <span>Chiang Mai, Thailand</span>
            </div>
          </div>

          {/* Contact Form */}
          <form
            className="contact-form"
            onSubmit={(e) => {
              e.preventDefault();
              alert("Message sent! 🚀 (ยังไม่ได้ต่อ backend นะ)");
            }}
          >
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Your Message" rows="5" required />
            <button type="submit" className="btn-primary">
              <Send size={16} style={{ marginRight: "6px" }} />
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
