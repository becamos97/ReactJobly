import { createContext } from "react";

const UserContext = createContext({
  currentUser: null,
  setCurrentUser: () => {},
  hasAppliedTo: () => false,
  applyTo: () => {}
});

export default UserContext;