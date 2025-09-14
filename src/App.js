import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from './Components/Navbar';
import Home from './Components/Home';
import Contact from './Components/contact'; // Make sure you have this component
import Footer from './Components/footer';
import Skills from './Components/Skills'; // Make sure you have this component
import Project from './Components/Project'; // Make sure you have this component

function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/project" element={<Project />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;
