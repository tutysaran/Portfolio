import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [activeLink, setActiveLink] = useState(null);
  const [hoverLink, setHoverLink] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const clickTimeoutRef = useRef(null);

  const menuItems = ["Home", "Skills", "Project", "Contact"];

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
      if (window.innerWidth > 768) setIsOpen(false);
    };
    const handleScroll = () => setScrolled(window.scrollY > 50);

    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
      if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);
    };
  }, []);

  const handleLinkClick = (item) => {
    if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);

    setActiveLink(item);
    setIsOpen(false);

    if (item.toLowerCase() === "contact") {
      navigate("/contact");
    } else if (item.toLowerCase() === "home") {
      navigate("/");
    } else if (item.toLowerCase() === "skills") {
       navigate("/skills");
    } else if (item.toLowerCase() === "project") {
      navigate("/project");
    } else if (item.toLowerCase() === "skills") {
      navigate("/skills");
    } else {
      const section = document.getElementById(item.toLowerCase());
      if (section) section.scrollIntoView({ behavior: "smooth" });
    }

    clickTimeoutRef.current = setTimeout(() => {
      setActiveLink(null);
      clickTimeoutRef.current = null;
    }, 1000);
  };

  const styles = {
    navbar: {
      background: scrolled ? "linear-gradient(90deg,#064e3b,#047857)" : "#064e3b",
      color: "white",
      position: "fixed",
      top: 0,
      width: "100%",
      zIndex: 1000,
      boxShadow: scrolled ? "0 8px 30px rgba(0,0,0,0.6)" : "0 2px 6px rgba(0,0,0,0.25)",
      transition: "all 0.35s ease",
    },
    container: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "12px 22px",
      maxWidth: "1200px",
      margin: "auto",
    },
    logo: { fontSize: "1.6rem", fontWeight: "700", letterSpacing: "0.3px" },
    navLinksWrapper: {
      display: isMobile ? (isOpen ? "flex" : "none") : "flex",
      position: isMobile ? "fixed" : "static",
      top: 0,
      left: 0,
      height: isMobile ? "100vh" : "auto",
      width: isMobile ? "100%" : "auto",
      background: isMobile ? "rgba(16, 18, 17, 0.95)" : "transparent",
      justifyContent: "center",
      alignItems: "center",
      flexDirection: isMobile ? "column" : "row",
      zIndex: 999,
      transition: "all 0.35s ease",
    },
    navLinks: {
      listStyle: "none",
      margin: 0,
      padding: 0,
      display: "flex",
      flexDirection: isMobile ? "column" : "row",
      gap: isMobile ? "20px" : "10px",
      alignItems: "center",
    },
    linkBase: {
      textDecoration: "none",
      color: "white",
      fontSize: "1.05rem",
      fontWeight: 600,
      textAlign: "center",
      padding: "12px 18px",
      minWidth: "100px",
      minHeight: "40px",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      transition: "all 0.25s ease",
      cursor: "pointer",
      userSelect: "none",
      borderRadius: "6px",
    },
    hamburger: {
      display: isMobile ? "flex" : "none",
      flexDirection: "column",
      gap: "6px",
      cursor: "pointer",
      padding: "6px",
      borderRadius: "6px",
      alignItems: "center",
      zIndex: 1001,
    },
    bar: { height: "3px", width: "26px", borderRadius: "4px", background: "white", transition: "all 0.25s ease" },
  };

  const getLinkStyle = (item) => {
    const isActive = activeLink === item;
    const isHover = hoverLink === item;
    const style = { ...styles.linkBase };

    if (isActive) {
      style.color = "#facc15";
      style.transform = "translateY(-2px) scale(1.03)";
      style.boxShadow = "0 4px 15px rgba(250,204,21,0.25)";
    } else if (isHover) {
      style.color = "#ffd86b";
      style.transform = "translateY(-2px) scale(1.05)";
      style.boxShadow = "0 6px 20px rgba(250,204,21,0.3)";
    }
    return style;
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.container}>
        <h1 style={styles.logo}>My Portfolio</h1>

        <div style={styles.navLinksWrapper}>
          <ul style={styles.navLinks}>
            {menuItems.map((item) => (
              <li key={item}>
                <a
                  style={getLinkStyle(item)}
                  onMouseEnter={() => setHoverLink(item)}
                  onMouseLeave={() => setHoverLink(null)}
                  onClick={() => handleLinkClick(item)}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <button
          onClick={() => setIsOpen((s) => !s)}
          aria-expanded={isOpen}
          aria-label="Toggle menu"
          style={{
            ...styles.hamburger,
            background: isOpen ? "rgba(255,255,255,0.04)" : "transparent",
          }}
        >
          <span style={{ ...styles.bar, transform: isOpen ? "rotate(45deg) translate(4px,4px)" : "none" }} />
          <span style={{ ...styles.bar, opacity: isOpen ? 0 : 1, transform: isOpen ? "translateX(-10px)" : "none" }} />
          <span style={{ ...styles.bar, transform: isOpen ? "rotate(-45deg) translate(5px,-5px)" : "none" }} />
        </button>
      </div>
    </nav>
  );
}
