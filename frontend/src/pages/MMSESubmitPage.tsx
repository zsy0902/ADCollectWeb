import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { ApiError } from "../api/request";
import { fetchMMSEHistory } from "../api/tests";
import { useAppState } from "../hooks/useAppState";
import type { TestHistoryItem } from "../types";

const MMSESubmitPage = () => {
  const { setLoading } = useAppState();
  const [items, setItems] = useState<TestHistoryItem[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      setLoading(true);
      setError("");
      try {
        const result = await fetchMMSEHistory();
        if (!cancelled) {
          setItems(result.items);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof ApiError ? err.message : "Failed to load MMSE history.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };
    void load();
    return () => {
      cancelled = true;
    };
  }, [setLoading]);

  return (
    <section className="panel-card submit-card">
      <h2>MMSE Submitted Successfully</h2>
      <p className="muted-text">MMSE history:</p>
      <ul className="history-list">
        {items.map((item) => (
          <li key={item.recordId}>
            {item.testDate} | Score: {item.totalScore || "-"}
          </li>
        ))}
      </ul>
      {error && <p className="error-text">{error}</p>}
      <Link to="/collector" className="primary-btn">
        Back to Collector
      </Link>
    </section>
  );
};

export default MMSESubmitPage;
