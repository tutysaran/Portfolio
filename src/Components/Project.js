import React, { useState } from "react";

export default function Projects() {
  const projects = [
    {
      name: "Grocery WebPoint Site",
      image: "https://i.pinimg.com/736x/b6/80/a6/b680a65ee456ba9299a356a2a0605392.jpg",
      Skills: "HTML, CSS, Bootstrap, JS, React JS",
      Description: "A full-stack grocery website with cart functionality.",
      code: "https://github.com/tutysaran/Grocery-Point",
      demo: "https://grocery-point-pyu19aypq-tutysarans-projects.vercel.app/",
    },
    {
      name: "Movie Ticket Booking",
      image: "https://i.pinimg.com/736x/e3/76/52/e3765213900a2e8caa8e3fd7f9833ccb.jpg",
      Skills: "HTML, CSS, Bootstrap, JS, React JS",
      Description: "Movie ticket booking, allowing users to view movie listings, showtimes, and book tickets.",
      code: "https://github.com/tutysaran/ticketBooking",
      demo: "https://ticket-booking-omega-eight.vercel.app/",
    },
    {
      name: "Food Order Site",
      image: "https://i.pinimg.com/736x/09/6e/6a/096e6a14442eb9dc1c861f722c598871.jpg",
      Skills: "HTML, CSS, Bootstrap, JS, React JS, Node.js, Express, MongoDB",
      Description: "Full-stack food ordering application with real-time order tracking.",
      code: "https://github.com/tutysaran/Backend-food-ordering",
      demo: "https://backend-food-ordering.vercel.app/",
    },
    {
      name: "Rental Bike & Car Site",
      image: "https://i.pinimg.com/736x/10/28/8b/10288b68119b8a749cab92060d0d6f57.jpg",
      Skills: "HTML, CSS, Bootstrap, JS, React JS",
      Description: "Full-stack rental application with real-time tracking.",
      code: "https://github.com/tutysaran/Rental-site",
      demo: "https://rental-site-frontend.vercel.app/",
    },
  ];

  const containerStyle = {
    padding: "50px 20px",
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0f0f0f, #1a1a1a)",
    color: "#fff",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    textAlign: "center",
  };

  const h1Style = {
    fontSize: "36px",
    marginBottom: "40px",
    color: "#00c896",
    textShadow: "0 0 10px #00c896",
  };

  const cardsWrapper = {
    display: "flex",
    flexWrap: "wrap",
    gap: "30px",
    justifyContent: "center",
  };

  const cardStyle = {
    width: "300px",
    background: "rgba(0,0,0,0.6)",
    borderRadius: "12px",
    overflow: "hidden",
    boxShadow: "0 8px 25px rgba(0, 200, 150, 0.5)",
    transition: "transform 0.3s, box-shadow 0.3s",
    cursor: "pointer",
  };

  const imgStyle = {
    width: "100%",
    height: "200px",
    objectFit: "cover",
    transition: "transform 0.3s",
  };

  const cardBody = {
    padding: "20px",
    textAlign: "left",
  };

  const projectName = {
    fontSize: "20px",
    fontWeight: "bold",
    marginBottom: "10px",
  };

  const projectInfo = {
    fontSize: "14px",
    marginBottom: "8px",
    color: "#ddd",
  };

  const btn = {
    padding: "10px 18px",
    margin: "5px",
    border: "none",
    borderRadius: "8px",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "0.3s",
  };

  const codeBtn = {
    ...btn,
    background: "#00c896",
    color: "#000",
  };

  const demoBtn = {
    ...btn,
    background: "#ffd700",
    color: "#000",
  };

  return (
    <section style={{ ...containerStyle, marginTop: "80px" }}>
      <h1 style={h1Style}>My Projects</h1>
      <div style={cardsWrapper}>
        {projects.map((project) => (
          <div
            key={project.name}
            style={cardStyle}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.05)";
              e.currentTarget.style.boxShadow = "0 15px 30px rgba(0,200,150,0.7)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow = "0 8px 25px rgba(0,200,150,0.5)";
            }}
          >
            <img src={project.image} alt={project.name} style={imgStyle} />
            <div style={cardBody}>
              <div style={projectName}>{project.name}</div>
              <div style={projectInfo}><strong>Skills:</strong> {project.Skills}</div>
              <div style={projectInfo}><strong>Description:</strong> {project.Description}</div>
              <button
                style={codeBtn}
                onClick={() => window.open(project.code, "_blank")}
              >
                Code
              </button>
              <button
                style={demoBtn}
                onClick={() => window.open(project.demo, "_blank")}
              >
                Demo
              </button>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @media(max-width:768px){
          div[style*="flexWrap"] { flex-direction: column; align-items: center; }
          div[style*="width: 300px"] { width: 90%; }
        }
        button:hover {
          transform: translateY(-3px);
          box-shadow: 0 6px 20px rgba(0,200,150,0.5);
        }
        img:hover {
          transform: scale(1.08);
        }
      `}</style>
    </section>
  );
}
