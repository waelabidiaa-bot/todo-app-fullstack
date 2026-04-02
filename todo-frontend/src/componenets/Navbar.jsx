import { Link } from 'react-router-dom';
import '../assets/pages.css'

function Navbar() {
  return (
    <nav className="navbar">
      <h1>Todo App</h1>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/todos">My Todos</Link></li>
        <li><Link to="/login">Login</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;