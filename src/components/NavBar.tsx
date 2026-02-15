import { Link } from "react-router-dom";
import "../css/NavBar.css";
// import LogoutButton from "../LogoutButton";
import { useAuth0 } from "@auth0/auth0-react";

function NavBar() {
  const { logout } = useAuth0();
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/" className="navbar-brand-link">
          <img
            src="/TravelAppLogo.png"
            alt="Travel App"
            className="navbar-brand-logo"
          />
          Travel App
        </Link>
      </div>
      <div className="navbar-links">
        <Link to="/" className="nav-link">
          Home
        </Link>
        <Link to="/favorites" className="nav-link">
          Saved Places
        </Link>
        <Link to="/admin" className="nav-link">
          Admin
        </Link>
        <button
          className="nav-link"
          onClick={() =>
            logout({ logoutParams: { returnTo: window.location.origin } })
          }
        >
          Log Out
        </button>
      </div>
    </nav>
  );
}

export default NavBar;
