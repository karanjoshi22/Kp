import React from "react";

const Hero = () => {
  return (
   <section className="hero">
      <div className="hero-content">
        <h1>Hi, I'm Karan Joshi 👋</h1>
        <h2>Frontend Developer</h2>
        <p>
          I build modern and responsive web applications using React.js
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn">View Projects</a>
          <a href="#contact" className="btn-outline">Contact Me</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
