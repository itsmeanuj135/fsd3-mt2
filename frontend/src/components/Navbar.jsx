import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="brand">Campus<span>Events</span></div>
      <div className="navlinks">
        <NavLink to="/">Dashboard</NavLink>
        <NavLink to="/events">Manage Events</NavLink>
        <NavLink to="/register">Student Registration</NavLink>
        <NavLink to="/registrations">View Registrations</NavLink>
      </div>
    </nav>
  );
}
