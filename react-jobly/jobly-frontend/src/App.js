import { useEffect, useMemo, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import JoblyApi from "./api";
import useLocalStorage from "./hooks/useLocalStorage";
import UserContext from "./auth/UserContext";
import NavBar from "./nav/NavBar";
import AppRoutes from "./routes/AppRoutes";
import LoadingSpinner from "./common/LoadingSpinner";

const LS_TOKEN_KEY = "jobly-token";

function App() {
  const navigate = useNavigate();
  const location = useLocation();

  const [token, setToken] = useLocalStorage(LS_TOKEN_KEY, null);
  const [currentUser, setCurrentUser] = useState(null);
  const [infoLoaded, setInfoLoaded] = useState(false);
  const [applications, setApplications] = useState(new Set());

  // Keep API token in sync
  useEffect(() => { JoblyApi.setToken(token); }, [token]);

  // Load current user when token changes
  useEffect(() => {
    async function getUser() {
      setInfoLoaded(false);
      try {
        if (token) {
          const { username } = jwtDecode(token);
          const user = await JoblyApi.getCurrentUser(username);
          setCurrentUser(user);
          setApplications(new Set(user.applications || []));
        } else {
          setCurrentUser(null);
          setApplications(new Set());
        }
      } catch (e) {
        console.error("App loadUser error:", e);
        setCurrentUser(null);
        setApplications(new Set());
      } finally {
        setInfoLoaded(true);
      }
    }
    getUser();
  }, [token]);

  function hasAppliedTo(jobId) {
    return applications.has(jobId);
  }

  async function applyTo(jobId) {
    if (hasAppliedTo(jobId) || !currentUser) return;
    const appliedId = await JoblyApi.applyToJob(currentUser.username, jobId);
    setApplications(prev => new Set([...prev, appliedId]));
  }

  async function login(credentials) {
    const newToken = await JoblyApi.login(credentials);
    setToken(newToken);
    // redirect back to where they came from or home
    const to = location.state?.from || "/";
    navigate(to, { replace: true });
  }

  async function signup(data) {
    const newToken = await JoblyApi.signup(data);
    setToken(newToken);
    navigate("/", { replace: true });
  }

  function logout() {
    setToken(null);
    setCurrentUser(null);
    navigate("/", { replace: true });
  }

  async function saveProfile(username, data) {
    const user = await JoblyApi.saveProfile(username, data);
    setCurrentUser(user);
  }

  const userContextValue = useMemo(() => ({
    currentUser,
    setCurrentUser,
    hasAppliedTo,
    applyTo
  }), [currentUser, applications]);

  if (!infoLoaded) return (
    <>
      <NavBar logout={logout} />
      <LoadingSpinner />
    </>
  );

  return (
    <UserContext.Provider value={userContextValue}>
      <NavBar logout={logout} />
     <div style={{padding:"8px 16px", fontWeight:700}}>
       {infoLoaded ? "Loaded app state" : "Loading user…"}
     </div>
      {infoLoaded ? (
        <AppRoutes
          login={login}
          signup={signup}
          saveProfile={saveProfile}
        />
      ) : (
        <LoadingSpinner />
      )}
    </UserContext.Provider>
  );
}
export default App;

// JoblyApi.token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZ" +
//     "SI6InRlc3R1c2VyIiwiaXNBZG1pbiI6ZmFsc2UsImlhdCI6MTU5ODE1OTI1OX0." +
//     "FtrMwBQwe6Ue-glIFgz_Nf8XxRT2YecFCiSpYL0fCXc";