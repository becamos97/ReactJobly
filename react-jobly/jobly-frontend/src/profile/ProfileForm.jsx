import { useContext, useState } from "react";
import UserContext from "../auth/UserContext";

export default function ProfileForm({ saveProfile }) {
  const { currentUser } = useContext(UserContext);

  const [formData, setFormData] = useState({
    username: currentUser.username,
    firstName: currentUser.firstName || "",
    lastName: currentUser.lastName || "",
    email: currentUser.email || "",
    password: "" // required by backend to confirm
  });

  const [saved, setSaved] = useState(false);
  const [formErrors, setFormErrors] = useState([]);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData(f => ({ ...f, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setFormErrors([]);
    setSaved(false);
    try {
      const data = { 
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        password: formData.password
      };
      await saveProfile(formData.username, data);
      setSaved(true);
      setFormData(f => ({ ...f, password: "" }));
    } catch (errs) {
      setFormErrors(errs);
    }
  }

  return (
    <div className="container">
      <div className="card">
        <h2>Profile</h2>
        <p className="muted">Change your details below.</p>

        {saved && <div className="tag" style={{ marginBottom: ".75rem" }}>Saved!</div>}
        {formErrors.length > 0 && <div className="muted" style={{ marginBottom: ".75rem" }}>{formErrors.join(", ")}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-field">
            <label>Username</label>
            <input className="input" value={formData.username} disabled readOnly />
          </div>
          <div className="form-field">
            <label>First name</label>
            <input className="input" name="firstName" value={formData.firstName} onChange={handleChange}/>
          </div>
          <div className="form-field">
            <label>Last name</label>
            <input className="input" name="lastName" value={formData.lastName} onChange={handleChange}/>
          </div>
          <div className="form-field">
            <label>Email</label>
            <input className="input" type="email" name="email" value={formData.email} onChange={handleChange}/>
          </div>
          <div className="form-field">
            <label>Confirm with password</label>
            <input className="input" type="password" name="password" value={formData.password} onChange={handleChange}/>
          </div>
          <button className="btn" type="submit">Save changes</button>
        </form>
      </div>
    </div>
  );
}