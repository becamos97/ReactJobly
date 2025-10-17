import { useEffect, useState } from "react";
import JoblyApi from "../api";
import LoadingSpinner from "../common/LoadingSpinner";
import CompanyCard from "./CompanyCard";
import SearchBox from "../common/SearchBox";

export default function CompanyList() {
  const [companies, setCompanies] = useState(null);

  useEffect(() => { search(); }, []);

  async function search(term) {
    const cs = await JoblyApi.getCompanies(term);
    setCompanies(cs);
  }

  if (!companies) return <LoadingSpinner />;

  return (
    <div className="container">
      <SearchBox placeholder="Search companies…" onSearch={search} />
      {companies.length === 0 ? <div className="muted">No companies.</div> :
        companies.map(c => <CompanyCard key={c.handle} company={c} />)}
    </div>
  );
}