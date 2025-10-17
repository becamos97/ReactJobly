import { Link } from "react-router-dom";

export default function CompanyCard({ company }) {
  return (
    <Link to={`/companies/${company.handle}`}>
      <div className="card" style={{ marginBottom: "1rem" }}>
        <div className="row" style={{ alignItems: "center" }}>
          <div className="col">
            <h3 style={{ margin: 0 }}>{company.name}</h3>
            <div className="muted">{company.description}</div>
          </div>
          {company.logoUrl && (
            <img src={company.logoUrl} alt={`${company.name} logo`} style={{ height: 44 }} />
          )}
        </div>
      </div>
    </Link>
  );
}