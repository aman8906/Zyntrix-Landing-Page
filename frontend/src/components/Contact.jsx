import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import "../styles/Contact.css";

const ContactSection = () => {
  const form = useRef();
  const [status, setStatus] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();

    // Ensure template variables match input "name" attributes
    emailjs
      .sendForm(
        "service_hbnt68c",      // Your EmailJS service ID
        "template_kyigrlf",     // Your EmailJS template ID
        form.current,
        "qB_5n3xHsk4gEGcNd"     // Your EmailJS public key
      )
      .then(
        (result) => {
          console.log(result.text);
          setStatus("✅ Message sent successfully!");
          e.target.reset();
        },
        (error) => {
          console.log(error.text);
          setStatus("❌ Failed to send. Please try again later.");
        }
      );
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">

        {/* Header */}
        <div className="contact-header">
          <h2>Contact Our Team</h2>
          <p>
            Tell us a bit about your situation and we'll get back to you within one business day.
            No sales pitch. No pressure. Just an honest conversation about how we might help.
          </p>
        </div>

        {/* Steps */}
        <div className="contact-steps">
          {["We Review", "We Respond", "We Talk"].map((title, i) => (
            <div key={i} className="contact-step">
              <div className="contact-step-number">{i + 1}</div>
              <h3>{title}</h3>
              <p>
                {title === "We Review" && "We review your message carefully."}
                {title === "We Respond" && "We respond within one business day."}
                {title === "We Talk" && "We have an honest conversation about next steps."}
              </p>
            </div>
          ))}
        </div>

        {/* Contact Form */}
        <div className="contact-form-box">
          <h3>Send Us a Message</h3>
          <form ref={form} className="contact-form" onSubmit={sendEmail}>
            <div>
              <label>Name *</label>
              <input type="text" name="user_name" placeholder="Your Name" required />
            </div>

            <div>
              <label>Company (optional)</label>
              <input type="text" name="company" placeholder="Company Name" />
            </div>

            <div>
              <label>Email *</label>
              <input type="email" name="user_email" placeholder="you@example.com" required />
            </div>

            <div>
              <label>What best describes your situation? *</label>
              <select name="situation" required>
                <option value="">Select one</option>
                <option value="Build something new">I need to build something new</option>
                <option value="Strategic guidance">I need strategic technical guidance</option>
                <option value="Project stalled">I have a project that's stalled or struggling</option>
                <option value="Other">Something else</option>
              </select>
            </div>

            <div className="full">
              <label>Tell us more about what you're looking for *</label>
              <textarea name="message" rows="4" placeholder="Describe your project..." required />
            </div>

            <div className="full">
              <label>How did you hear about us? (optional)</label>
              <select name="referral">
                <option value="">Select an option</option>
                <option value="Referral">Referral</option>
                <option value="Search Engine">Search Engine</option>
                <option value="Social Media">Social Media</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <button type="submit">Send Message</button>
          </form>

          {status && <p className="form-status">{status}</p>}
        </div>

      </div>
    </section>
  );
};

export default ContactSection;
