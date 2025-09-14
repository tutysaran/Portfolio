import React from "react";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

export default function Footer() {
  const footerStyle = {
    background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
    color: "white",
    textAlign: "center",
    padding: "40px 20px",
    overflow: "hidden",
    perspective: "1000px",
  };

  return (
    <footer style={footerStyle}>
      {/* Footer Text */}
      <h2 className="footer-title">
        🚀 Designed & Built by <span style={{ color: "#00c896" }}>Saran</span>
      </h2>

      {/* Social Icons */}
      <div className="footer-icons">
        <a href="https://github.com/tutysaran" target="_blank" rel="noopener noreferrer">
          <FaGithub className="footer-icon" />
        </a>
        <a href="https://www.linkedin.com/in/saran-raj-b4392b2ba/" target="_blank" rel="noopener noreferrer">
          <FaLinkedin className="footer-icon" />
        </a>
        <a href="https://twitter.com/tutysaran" target="_blank" rel="noopener noreferrer">
          <FaTwitter className="footer-icon" />
        </a>
      </div>

      {/* Extra Glow Animated Background & Responsive */}
      <style>
        {`
          footer {
            animation: gradientShift 8s ease infinite;
            background-size: 400% 400%;
          }

          @keyframes gradientShift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }

          .footer-title {
            font-size: 18px;
            margin: 10px 0;
            display: inline-block;
            transition: transform 0.5s ease-in-out;
          }

          .footer-title:hover {
            transform: rotateX(10deg) rotateY(10deg) scale(1.1);
            text-shadow: 0 0 15px #00c896, 0 0 25px #00c896;
          }

          .footer-icons {
            margin-top: 20px;
            display: flex;
            justify-content: center;
            gap: 30px;
            flex-wrap: wrap;
            align-items: center;
          }

          .footer-icon {
            font-size: 28px;
            color: #fff;
            cursor: pointer;
            transition: transform 0.5s, color 0.5s, text-shadow 0.5s;
          }

          .footer-icon:hover {
            transform: translateY(-10px) rotateY(20deg) scale(1.2);
            color: #00c896;
            text-shadow: 0 0 10px #00c896, 0 0 25px #00c896;
          }

          /* Mobile Responsive */
          @media (max-width: 768px) {
            .footer-title {
              font-size: 16px !important;
              text-align: center;
              display: block;
            }

            .footer-icons {
              gap: 20px !important;
              justify-content: center;
            }

            .footer-icon {
              font-size: 24px !important;
            }
          }
        `}
      </style>
    </footer>
  );
}
