const Navbar = () => {
  return (
    <header className="d-flex flex-wrap justify-content-between align-items-center py-3 border-bottom navbar-custom">
      
      <a
        href="/"
        className="d-flex align-items-center text-decoration-none"
      >
        <span className="fs-4">Karan Joshi</span>
      </a>

      <ul className="nav nav-pills">
        <li className="nav-item">
          <a href="#home" className="nav-link active">Home</a>
        </li>

        <li className="nav-item">
          <a href="#about" className="nav-link">About</a>
        </li>

        <li className="nav-item">
          <a href="#projects" className="nav-link">Projects</a>
        </li>

        <li className="nav-item">
          <a href="#contact" className="nav-link">Contact</a>
        </li>
      </ul>

    </header>
  );
};

export default Navbar;