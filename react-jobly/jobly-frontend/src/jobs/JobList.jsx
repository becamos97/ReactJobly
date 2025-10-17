import { useEffect, useState, useContext } from "react";
import JoblyApi from "../api";
import JobCard from "./JobCard.jsx";
import LoadingSpinner from "../common/LoadingSpinner";
import SearchBox from "../common/SearchBox";
import UserContext from "../auth/UserContext";

export default function JobList() {
  const [jobs, setJobs] = useState(null);
  const { applyTo } = useContext(UserContext);

  useEffect(() => { search(); }, []);

  async function search(term) {
    const j = await JoblyApi.getJobs(term);
    setJobs(j);
  }

  async function handleApply(jobId) {
    await applyTo(jobId);
    // Optimistic UI: nothing else required; context tracks applied
  }

  if (!jobs) return <LoadingSpinner />;

  return (
    <div className="container">
      <SearchBox placeholder="Search jobs…" onSearch={search} />
      {jobs.length === 0 ? <div className="muted">No jobs.</div> :
        jobs.map(j => <JobCard key={j.id} job={j} onApply={handleApply} />)}
    </div>
  );
}