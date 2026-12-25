
import { NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-container">

        <NavLink to="/" className="logo">
          Edu<span>Blog</span>
        </NavLink>

        <nav className="nav-links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/new">Create Article</NavLink>
          <NavLink to="/about">About</NavLink>
        </nav>

      </div>
    </header>
  );
}

export default Navbar;
