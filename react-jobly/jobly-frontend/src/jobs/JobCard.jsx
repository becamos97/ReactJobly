import { useContext } from "react";
import UserContext from "../auth/UserContext";

export default function JobCard({ job, onApply }) {
  const { hasAppliedTo } = useContext(UserContext);
  const applied = hasAppliedTo(job.id);

  return (
    <div className="card" style={{ marginBottom: "1rem" }}>
      <div className="row" style={{ alignItems: "center" }}>
        <div className="col">
          <h3 style={{ margin: 0 }}>{job.title}</h3>
          <div className="muted">{job.companyName}</div>
          <div className="muted">Salary: {job.salary ?? "—"} | Equity: {job.equity ?? "—"}</div>
        </div>
        <div>
          <button className="btn" disabled={applied} onClick={() => onApply(job.id)}>
            {applied ? "Applied" : "Apply"}
          </button>
        </div>
      </div>
    </div>
  );
}