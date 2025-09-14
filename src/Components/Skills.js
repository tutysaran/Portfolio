import React, { useEffect, useState } from "react";

export default function Skills() {
  const skills = [
    { name: "HTML", level: 90 },
    { name: "CSS & Bootstrap", level: 85 },
    { name: "JavaScript", level: 80 },
    { name: "React JS", level: 85 },
    { name: "Node JS", level: 75 },
    { name: "Express JS", level: 70 },
    { name: "MongoDB", level: 70 },
    { name: "Git & GitHub", level: 80 },
  ];

  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
  }, []);

  const containerStyle = {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0f0f0f, #1a1a1a)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "60px 20px",
    color: "#fff",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  };

  const h1Style = {
    fontSize: "40px",
    marginBottom: "50px",
    color: "#00c896",
    textShadow: "0 0 20px #00ffb3, 0 0 40px #00c896",
  };

  const cardsWrapper = {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "25px",
  };

  const cardStyle = {
    perspective: "1000px",
    width: "180px",
    height: "180px",
  };

  const cardInner = {
    position: "relative",
    width: "100%",
    height: "100%",
    textAlign: "center",
    transition: "transform 0.8s",
    transformStyle: "preserve-3d",
    boxShadow: "0 8px 30px rgba(0, 200, 150, 0.4)",
    borderRadius: "15px",
    cursor: "pointer",
  };

  const cardFace = {
    position: "absolute",
    width: "100%",
    height: "100%",
    backfaceVisibility: "hidden",
    borderRadius: "15px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold",
    fontSize: "18px",
    color: "#fff",
    textShadow: "0 0 5px #00c896",
  };

  const frontFace = {
    ...cardFace,
    background: "linear-gradient(135deg, #064e3b, #047857)",
  };

  const backFace = {
    ...cardFace,
    background: "#000",
    transform: "rotateY(180deg)",
    fontSize: "16px",
  };

  const progressBar = (level) => ({
    width: animate ? `${level}%` : "0%",
    height: "8px",
    background: "linear-gradient(90deg, #00c896, #00ffb3)",
    borderRadius: "4px",
    marginTop: "10px",
    transition: "width 2s ease-in-out",
    boxShadow: "0 0 10px #00c896, 0 0 20px #00ffb3",
  });

  return (
    <section style={{ ...containerStyle, marginTop: "80px" }}>
  <h1 style={h1Style}>My Skills</h1>
  <div style={cardsWrapper}>
    {skills.map((skill, i) => (
      <div
        key={skill.name}
        style={cardStyle}
        onMouseEnter={(e) => {
          e.currentTarget.firstChild.style.transform = "rotateY(180deg)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.firstChild.style.transform = "rotateY(0deg)";
        }}
      >
        <div style={cardInner}>
          <div style={frontFace}>{skill.name}</div>
          <div style={backFace}>
            {skill.level}% Proficiency
            <div style={progressBar(skill.level)}></div>
          </div>
        </div>
      </div>
    ))}
  </div>

  <style>{`
    @media(max-width:768px){
      h1 { font-size: 32px; text-align: center; }
      div[style*="flexWrap"] { gap: 15px; }
      div[style*="width: 180px"] { width: 140px; height: 140px; }
    }
  `}</style>
</section>

  );
}
