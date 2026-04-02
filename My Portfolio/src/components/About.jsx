const About = () => {
  return (
    <section id="about" className="about">
      
      <div className="about-container">
        
        {/* Left Side */}
        <div className="about-text">
          <h2>About Me</h2>

          <p>
            I'm <span>Karan Joshi</span>, a Frontend Developer who enjoys building
            modern, responsive, and user-friendly web applications using React.js.
          </p>

          <p>
            I have hands-on experience with HTML, CSS, JavaScript, and React.
            Currently, I am learning Node.js to become a full-stack developer.
          </p>

          <p>
            I love solving real-world problems through projects and continuously
            improving my skills.
          </p>

          <div className="about-buttons">
            <a href="#projects" className="btn">View Projects</a>
          </div>
        </div>

        {/* Right Side */}
        <div className="about-image">
          <img
            src="https://via.placeholder.com/300"
            alt="profile"
          />
        </div>

      </div>
    </section>
  );
};

export default About;