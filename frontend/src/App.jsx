import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [nextPage, setNextPage] = useState(null);
  const [prevPage, setPrevPage] = useState(null);

  const fetchJobs = (url = "http://127.0.0.1:8000/api/jobs/") => {
    setLoading(true);
    axios.get(url, { params: searchTerm ? { search: searchTerm } : {} })
      .then(res => {
        setJobs(res.data.results || []);
        setNextPage(res.data.next);
        setPrevPage(res.data.previous);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError("Failed to fetch jobs");
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchJobs();
  };

  if (loading) return <p style={{ textAlign: "center" }}>Loading jobs...</p>;
  if (error) return <p style={{ textAlign: "center", color: "red" }}>{error}</p>;

  return (
    <div style={{ maxWidth: "800px", margin: "20px auto", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ textAlign: "center", color: "#333" }}>Job Portal</h1>

      {/* Search */}
      <form onSubmit={handleSearch} style={{ display: "flex", marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Search jobs by title, company, or location..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          style={{
            padding: "10px",
            flex: 1,
            border: "1px solid #ccc",
            borderRadius: "5px 0 0 5px",
            outline: "none"
          }}
        />
        <button
          type="submit"
          style={{
            padding: "10px 20px",
            border: "none",
            backgroundColor: "#007bff",
            color: "white",
            cursor: "pointer",
            borderRadius: "0 5px 5px 0"
          }}
        >
          Search
        </button>
      </form>

      {/* Job List */}
      {jobs.length === 0 ? (
        <p style={{ textAlign: "center", color: "#666" }}>No jobs found.</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {jobs.map(job => (
            <li
              key={job.id}
              style={{
                padding: "15px",
                marginBottom: "15px",
                borderRadius: "8px",
                boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
                border: "1px solid #e0e0e0",
                backgroundColor: "#fff",
                transition: "transform 0.2s",
              }}
              onMouseEnter={e => e.currentTarget.style.transform = "scale(1.02)"}
              onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
            >
              <h3 style={{ margin: "0 0 5px 0", color: "#007bff" }}>{job.title}</h3>
              <p style={{ margin: 0, color: "#555" }}>
                {job.company} — {job.location}
              </p>
            </li>
          ))}
        </ul>
      )}

      {/* Pagination */}
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: "20px" }}>
        <button
          onClick={() => prevPage && fetchJobs(prevPage)}
          disabled={!prevPage}
          style={{
            padding: "8px 15px",
            border: "1px solid #ccc",
            backgroundColor: prevPage ? "#007bff" : "#f0f0f0",
            color: prevPage ? "white" : "#999",
            borderRadius: "5px",
            cursor: prevPage ? "pointer" : "not-allowed"
          }}
        >
          Previous
        </button>
        <button
          onClick={() => nextPage && fetchJobs(nextPage)}
          disabled={!nextPage}
          style={{
            padding: "8px 15px",
            border: "1px solid #ccc",
            backgroundColor: nextPage ? "#007bff" : "#f0f0f0",
            color: nextPage ? "white" : "#999",
            borderRadius: "5px",
            cursor: nextPage ? "pointer" : "not-allowed"
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default App;
