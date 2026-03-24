import { useAuth } from "../context/useAuth";
import "./Navbar.css";

const Navbar = ({ title }) => {
  const { logout } = useAuth();

  return (
    <div className="navbar">
      <h3>{title}</h3>
      <button onClick={logout}>Logout</button>
    </div>
  );
};

export default Navbar;