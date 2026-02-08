import React from 'react';
import { NavLink } from 'react-router-dom';

const Navbar: React.FC = () => {
  return (
    <nav className="navbar navbar-expand navbar-dark bg-dark px-3">
      <NavLink to="/" className="navbar-brand">
        Calorie tracker
      </NavLink>

      <div className="navbar-nav">
        <NavLink to="/" className="nav-link">
          Meals
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
