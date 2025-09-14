import React, { useState } from "react";
import { FaEnvelope, FaPhone, FaLinkedin, FaMapMarkerAlt } from "react-icons/fa";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <>
      {/* Responsive meta tag */}
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      
      <section
        style={{
          minHeight: "100vh",
          marginTop:"80px",
          padding: "40px 15px",
          background: "#0a0a0a",
          fontFamily: "'Fira Code', monospace",
          color: "#00ff99",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          position: "relative",
          overflow: "hidden",
          boxSizing: "border-box",
        }}
      >
        {/* Animated background lines */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background:
              "repeating-linear-gradient(90deg, rgba(0,255,153,0.05) 0px, rgba(0,255,153,0.05) 1px, transparent 1px, transparent 20px)",
            zIndex: 0,
          }}
        ></div>

        <h1
          style={{
            fontSize: "clamp(32px, 8vw, 42px)",
            margin: "40px 0",
            color: "#00ff99",
            zIndex: 1,
            textAlign: "center",
          }}
        >
          Contact Me
        </h1>

        <div
          className="contact-wrapper"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "40px",
            justifyContent: "center",
            width: "100%",
            maxWidth: "1000px",
            zIndex: 1,
          }}
        >
          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "20px",
              width: "100%",
              maxWidth: "450px",
              background: "#111",
              padding: "25px",
              borderRadius: "15px",
              boxShadow: "0 0 20px #00ff99",
              border: "1px solid #00ff99",
              transition: "0.3s",
              boxSizing: "border-box",
            }}
          >
            {submitted && (
              <p style={{ color: "#00ff99", textAlign: "center", margin: "0 0 15px 0" }}>
                Thanks! Your message has been sent.
              </p>
            )}
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              style={{
                padding: "14px 15px",
                borderRadius: "8px",
                border: "1px solid #00ff99",
                outline: "none",
                fontSize: "16px",
                background: "#111",
                color: "#00ff99",
                transition: "0.3s",
                minHeight: "48px",
                boxSizing: "border-box",
              }}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              style={{
                padding: "14px 15px",
                borderRadius: "8px",
                border: "1px solid #00ff99",
                outline: "none",
                fontSize: "16px",
                background: "#111",
                color: "#00ff99",
                transition: "0.3s",
                minHeight: "48px",
                boxSizing: "border-box",
              }}
              required
            />
            <textarea
              name="message"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
              style={{
                padding: "14px 15px",
                borderRadius: "8px",
                border: "1px solid #00ff99",
                outline: "none",
                fontSize: "16px",
                background: "#111",
                color: "#00ff99",
                minHeight: "140px",
                resize: "vertical",
                transition: "0.3s",
                boxSizing: "border-box",
              }}
              required
            />
            <button
              type="submit"
              style={{
                padding: "16px 20px",
                borderRadius: "8px",
                border: "1px solid #00ff99",
                background: "transparent",
                color: "#00ff99",
                fontWeight: "bold",
                fontSize: "16px",
                cursor: "pointer",
                textTransform: "uppercase",
                letterSpacing: "1px",
                transition: "0.3s",
                boxShadow: "0 0 10px #00ff99",
                minHeight: "50px",
              }}
              onMouseEnter={(e) => {
                e.target.style.background = "#00ff99";
                e.target.style.color = "#000";
              }}
              onMouseLeave={(e) => {
                e.target.style.background = "transparent";
                e.target.style.color = "#00ff99";
              }}
            >
              Send Message
            </button>
          </form>

          {/* Contact Info */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "20px",
              background: "#111",
              padding: "25px",
              borderRadius: "15px",
              boxShadow: "0 0 20px #00ff99",
              border: "1px solid #00ff99",
              width: "100%",
              maxWidth: "450px",
              boxSizing: "border-box",
            }}
          >
            <h2 style={{ color: "#00ff99", marginBottom: "15px", fontSize: "24px" }}>
              Contact Info
            </h2>
            <p style={{ display: "flex", alignItems: "center", gap: "10px", margin: "8px 0" }}>
              <FaEnvelope />
              <a
                href="mailto:selvakumarraj432@gmail.com"
                style={{ color: "#00ff99", textDecoration: "none", fontSize: "14px", wordBreak: "break-all" }}
              >
                selvakumarraj432@gmail.com
              </a>
            </p>
            <p style={{ display: "flex", alignItems: "center", gap: "10px", margin: "8px 0" }}>
              <FaPhone />
              <a
                href="tel:9360419188"
                style={{ color: "#00ff99", textDecoration: "none", fontSize: "14px" }}
              >
                +91 9360419188
              </a>
            </p>
            <p style={{ display: "flex", alignItems: "center", gap: "10px", margin: "8px 0" }}>
              <FaLinkedin />
              <a
                href="https://www.linkedin.com/in/saran-raj-b4392b2ba/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#00ff99", textDecoration: "none", fontSize: "14px" }}
              >
                LinkedIn Profile
              </a>
            </p>
            <p style={{ display: "flex", alignItems: "flex-start", gap: "10px", margin: "8px 0" }}>
              <FaMapMarkerAlt style={{ marginTop: "3px", flexShrink: 0 }} />
              <span style={{ fontSize: "14px" }}>
                3/101 Mariamman Kovil Street, <br />
                Thiruvannathapuram, Tirunelveli 627353
              </span>
            </p>
          </div>
        </div>

        <style>{`
          input:focus, textarea:focus {
            border-color: #00ff99;
            box-shadow: 0 0 8px #00ff99;
          }
          button:hover {
            transform: translateY(-2px);
            box-shadow: 0 0 20px #00ff99;
          }
          
          /* Mobile Responsive Styles */
          @media (max-width: 768px) {
            section {
              padding: 30px 15px;
            }
            
            .contact-wrapper {
              flex-direction: column;
              gap: 30px !important;
              align-items: center;
            }
            
            form, .contact-info {
              width: 100% !important;
              max-width: 100% !important;
              padding: 20px !important;
            }
            
            h1 {
              margin: 20px 0 30px 0 !important;
              font-size: 32px !important;
            }
          }
          
          @media (max-width: 480px) {
            section {
              padding: 20px 10px;
            }
            
            form, .contact-info {
              padding: 15px !important;
            }
            
            input, textarea, button {
              font-size: 14px !important;
            }
            
            h1 {
              font-size: 28px !important;
            }
            
            h2 {
              font-size: 20px !important;
            }
          }
        `}</style>
      </section>
    </>
  );
}