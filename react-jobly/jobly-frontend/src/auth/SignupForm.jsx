import { useState } from "react";

export default function SignupForm({ signup }) {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    firstName: "",
    lastName: "",
    email: ""
  });
  const [formErrors, setFormErrors] = useState([]);

  async function handleSubmit(e) {
    e.preventDefault();
    setFormErrors([]);
    try {
      await signup(formData);
    } catch (errs) {
      setFormErrors(errs);
    }
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData(f => ({ ...f, [name]: value }));
  }

  return (
    <div className="container">
      <div className="card">
        <h2>Sign up</h2>
        {formErrors.length > 0 && (
          <div className="muted" style={{ marginBottom: ".75rem" }}>
            {formErrors.join(", ")}
          </div>
        )}
        <form onSubmit={handleSubmit}>
          <div className="form-field">
            <label>Username</label>
            <input className="input" name="username" value={formData.username} onChange={handleChange}/>
          </div>
          <div className="form-field">
            <label>Password</label>
            <input className="input" type="password" name="password" value={formData.password} onChange={handleChange}/>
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
          <button className="btn" type="submit">Create account</button>
        </form>
      </div>
    </div>
  );
}