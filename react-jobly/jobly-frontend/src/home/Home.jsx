import { Link } from "react-router-dom";
import { useContext } from "react";
import UserContext from "../auth/UserContext";

export default function Home() {
  const { currentUser } = useContext(UserContext);

  return (
    <div style={{ padding: 24 }}>
      <h1>Jobly (Home)</h1>
      <p>All the jobs in one place.</p>
      {currentUser ? (
        <p>Welcome back, <strong>{currentUser.firstName || currentUser.username}</strong>!</p>
      ) : (
        <div style={{ display: "flex", gap: 12 }}>
          <Link className="btn" to="/login">Log in</Link>
          <Link className="btn" to="/signup">Sign up</Link>
        </div>
      )}
      <div style={{ marginTop: 16 }}>
        <Link to="/companies">Companies</Link> · <Link to="/jobs">Jobs</Link> · <Link to="/profile">Profile</Link>
      </div>
    </div>
  );
}