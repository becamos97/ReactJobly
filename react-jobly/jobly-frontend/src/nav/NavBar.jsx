import { Link, NavLink } from "react-router-dom";
import { useContext } from "react";
import UserContext from "../auth/UserContext";

export default function NavBar({ logout }) {
  const { currentUser } = useContext(UserContext);

  return (
    <nav className="nav">
      <div className="brand">
        <Link to="/">Jobly</Link>
      </div>

      <div className="links">
        {currentUser ? (
          <>
            <NavLink to="/companies">Companies</NavLink>
            <NavLink to="/jobs">Jobs</NavLink>
            <NavLink to="/profile">Profile</NavLink>
            <span className="tag">@{currentUser.username}</span>
            <button className="btn" onClick={logout}>Log out</button>
          </>
        ) : (
          <>
            <NavLink to="/login">Log in</NavLink>
            <NavLink to="/signup">Sign up</NavLink>
          </>
        )}
      </div>
    </nav>
  );
}