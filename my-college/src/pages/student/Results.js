import { useState, useEffect } from "react";
import axios from "axios";

export default function Results() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get(`${process.env.REACT_APP_API_URL}/results`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setResults(response.data);
      } catch (error) {
        console.error("Error fetching results:", error);
        alert("Failed to fetch results.");
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, []);

  if (loading) {
    return <div className="text-center">Loading results...</div>;
  }

  return (
    <div>
      <h2 className="mb-4">Examination Results</h2>

      <div className="card p-4">
        <h4 className="mb-3">My Results</h4>
        {results.length > 0 ? (
          <div className="table-responsive">
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>Subject</th>
                  <th>Marks</th>
                </tr>
              </thead>
              <tbody>
                {results.map((result) => (
                  <tr key={result.id}>
                    <td>{result.subject}</td>
                    <td>{result.marks}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-muted">No results have been published yet.</p>
        )}
      </div>
    </div>
  );
}
