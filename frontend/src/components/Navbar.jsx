import { Link } from "react-router";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Campus Events</h2>

      <div>
        <Link to="/">Dashboard</Link>
        <Link to="/events">Events</Link>
        <Link to="/register">Register</Link>
        <Link to="/registrations">Registrations</Link>
      </div>
    </nav>
  );
}

export default Navbar;