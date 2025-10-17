import { useState } from "react";

export default function SearchBox({ initialTerm = "", onSearch, placeholder = "Search…" }) {
  const [term, setTerm] = useState(initialTerm);

  function handleSubmit(e) {
    e.preventDefault();
    onSearch(term.trim() || undefined);
  }

  return (
    <form onSubmit={handleSubmit} className="row" style={{ marginBottom: "1rem" }}>
      <div className="col" style={{ flex: "1 1 auto" }}>
        <input
          className="input"
          value={term}
          onChange={e => setTerm(e.target.value)}
          placeholder={placeholder}
        />
      </div>
      <button className="btn" type="submit">Search</button>
    </form>
  );
}