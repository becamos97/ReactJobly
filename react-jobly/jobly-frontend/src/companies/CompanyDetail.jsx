import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import JoblyApi from "../api";
import LoadingSpinner from "../common/LoadingSpinner";
import JobCard from "../jobs/JobCard";
import UserContext from "../auth/UserContext";

export default function CompanyDetail() {
  const { handle } = useParams();
  const [company, setCompany] = useState(null);
  const { applyTo } = useContext(UserContext);

  useEffect(() => {
    async function fetchCompany() {
      const c = await JoblyApi.getCompany(handle);
      setCompany(c);
    }
    fetchCompany();
  }, [handle]);

  if (!company) return <LoadingSpinner />;

  return (
    <div className="container">
      <div className="card" style={{ marginBottom: "1rem" }}>
        <h2 style={{ margin: 0 }}>{company.name}</h2>
        <div className="muted">{company.description}</div>
      </div>
      {company.jobs.map(j => (
        <JobCard key={j.id} job={{ ...j, companyName: company.name }} onApply={applyTo} />
      ))}
    </div>
  );
}