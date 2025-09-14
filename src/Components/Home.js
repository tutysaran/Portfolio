import React, { useState, useEffect } from "react";

export default function Home() {
  const roles = [
    "Frontend Developer",
    "React Developer",
    "Creative Coder",
    "Mern Stack Developer",
  ];
  const [index, setIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // Hacker text effect for name
  const [glitchText, setGlitchText] = useState("");
  const targetName = "Hi, I'm Saranraj 💫";
  const chars = "01#$%&*@ABCDEFGHIJKLMNOPQRSTUVWXYZ";

  useEffect(() => {
    let frame = 0;
    const interval = setInterval(() => {
      frame++;
      setGlitchText((prev) => {
        if (frame > targetName.length * 5) return targetName; // Done
        return targetName
          .split("")
          .map((ch, i) => {
            if (frame / 5 > i) return ch;
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("");
      });
    }, 50);
    return () => clearInterval(interval);
  }, []);

  // Typing effect for roles
  useEffect(() => {
    const currentRole = roles[index];
    let typingSpeed = isDeleting ? 50 : 100;

    const timeout = setTimeout(() => {
      if (!isDeleting && displayText.length < currentRole.length) {
        setDisplayText(currentRole.slice(0, displayText.length + 1));
      } else if (isDeleting && displayText.length > 0) {
        setDisplayText(currentRole.slice(0, displayText.length - 1));
      } else if (!isDeleting && displayText.length === currentRole.length) {
        setTimeout(() => setIsDeleting(true), 1000);
      } else if (isDeleting && displayText.length === 0) {
        setIsDeleting(false);
        setIndex((prev) => (prev + 1) % roles.length);
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, index, roles]);

  const containerStyle = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "50px 20px",
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0f0f0f, #1a1a1a)",
    flexWrap: "wrap",
    textAlign: "center",
    color: "#f5f5f5",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  };

  const leftStyle = {
    flex: "1 1 300px",
    display: "flex",
    justifyContent: "center",
    marginBottom: "20px",
    position: "relative",
  };

  const imgWrapperStyle = {
    borderRadius: "50%",
    padding: "8px",
    background: "linear-gradient(270deg, #00c896, #00ffb3, #00c896, #00ffb3)",
    backgroundSize: "600% 600%",
    animation: "gradientBorder 6s ease infinite",
    position: "relative",
    boxShadow: "0 0 25px #00c896, 0 0 50px #00ffb3",
  };

  const imgStyle = {
    width: "100%",
    maxWidth: "320px",
    height: "auto",
    borderRadius: "50%",
    objectFit: "cover",
    border: "5px solid transparent",
    display: "block",
  };

  const rightStyle = {
    flex: "1 1 280px",
    paddingLeft: "30px",
    textAlign: "left",
    minWidth: "280px",
  };

  const h1Style = {
    fontSize: "42px",
    marginBottom: "10px",
    fontWeight: "bold",
    fontFamily: "monospace",
    color: "#00c896",
    textShadow: "0 0 10px #00c896",
  };

  const h2Style = { fontSize: "28px", color: "#ddd", minHeight: "40px" };
  const cursorStyle = {
    display: "inline-block",
    animation: "blink 0.8s infinite",
    color: "#00c896",
    fontWeight: "bold",
  };
  const pStyle = {
    marginTop: "15px",
    color: "#aaa",
    maxWidth: "500px",
    lineHeight: "1.6",
  };
  const btnStyle = {
    display: "inline-block",
    marginTop: "25px",
    padding: "12px 25px",
    background: "#00c896",
    color: "black",
    textDecoration: "none",
    borderRadius: "8px",
    transition: "0.3s",
    fontWeight: "bold",
    boxShadow: "0px 4px 15px rgba(0, 200, 150, 0.4)",
  };

  return (
    <section style={containerStyle}>
      <div style={{ ...leftStyle, marginTop: "80px" }}>
        <div style={imgWrapperStyle}>
          <img src="/myphoto.jpg" alt="Profile" style={imgStyle} />
        </div>
      </div>

      <div style={rightStyle}>
        {/* Hacker effect name */}
        <h1 style={h1Style}>{glitchText}</h1>

        {/* Typing roles */}
        <h2 style={h2Style}>
          {displayText}
          <span style={cursorStyle}>|</span>
        </h2>

        <p style={pStyle}>
          I build clean and responsive websites. I focus on simple design and
          easy user experience. I enjoy turning ideas into working web pages.
        </p>

        <a href="/Resume.pdf" download="Resume.pdf" style={btnStyle}>
          ☛ Resume Download
        </a>
      </div>

      <style>{`
        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }
        @keyframes gradientBorder {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        a:hover {
          background: #00e6b8 !important;
          transform: translateY(-2px);
          box-shadow: 0px 6px 20px rgba(0, 230, 184, 0.6);
        }
        @media (max-width: 768px) {
          section { padding: 30px 10px; }
          h1 { font-size: 32px !important; text-align: center; }
          h2 { font-size: 22px !important; text-align: center; }
          div[style*="padding-left"] { padding-left: 0 !important; text-align: center !important; }
          p { text-align: center !important; max-width: 100% !important; }
          a { margin: 20px 0 0 0 !important; }
        }
      `}</style>
    </section>
  );
}
