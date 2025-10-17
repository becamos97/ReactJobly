import { useState } from "react";

export default function LoginForm({ login }) {
  const [formData, setFormData] = useState({
    username: "testuser",
    password: "password",
  });
  const [formErrors, setFormErrors] = useState([]);

  async function handleSubmit(e) {
    e.preventDefault();
    setFormErrors([]);
    try {
      await login(formData);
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
        <h2>Log in</h2>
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
            <input className="input" name="password" type="password" value={formData.password} onChange={handleChange}/>
          </div>
          <button className="btn" type="submit">Log in</button>
        </form>
      </div>
    </div>
  );
}