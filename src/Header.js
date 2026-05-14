import { Link, NavLink } from 'react-router-dom';
import { MdStorefront } from 'react-icons/md';
import { FiSearch, FiShoppingCart, FiUser } from 'react-icons/fi';
import './Header.css';

export default function Header() {
  return (
    <header className="header">
      <div className="header-container">
        
        <Link to="/" className="logo">
          <MdStorefront className="logo-icon" />
          <span>GroCo</span>
        </Link>

        <nav className="nav-links">
          <NavLink to="/" className={({ isActive }) => 
            isActive ? 'nav-link active' : 'nav-link'
          }>
            Home
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => 
            isActive ? 'nav-link active' : 'nav-link'
          }>
            About Us
          </NavLink>
          <NavLink to="/categories" className={({ isActive }) => 
            isActive ? 'nav-link active' : 'nav-link'
          }>
            Categories
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => 
            isActive ? 'nav-link active' : 'nav-link'
          }>
            Contact
          </NavLink>
        </nav>

        <div className="header-icons">
          <FiSearch />
          <FiShoppingCart />
          <FiUser />
        </div>
      </div>
    </header>
  );
}