import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">🎓 College Portal</div>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/register">Admission</Link>
        <Link to="/about">About</Link>
      </div>
    </nav>
  );
};

export default Navbar;