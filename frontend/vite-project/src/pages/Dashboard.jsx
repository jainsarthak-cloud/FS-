import { useEffect, useState, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getDashboard, searchJournals, deleteJournal } from "../services/api";
import { useSelector } from "react-redux";
import Loader from "../components/Loader";

const DIFF_COLORS = { Easy: "tag-easy", Medium: "tag-medium", Hard: "tag-hard" };

const StatCard = ({ label, value, icon, sub }) => (
  <div className="stat-card">
    <div className="stat-icon">{icon}</div>
    <div className="stat-info">
      <span className="stat-value">{value}</span>
      <span className="stat-label">{label}</span>
      {sub && <span className="stat-sub">{sub}</span>}
    </div>
  </div>
);

const Dashboard = () => {
  const { user } = useSelector((s) => s.user);
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState({ topic: "", difficultyLevel: "", startDate: "", endDate: "" });
  const [searchResults, setSearchResults] = useState(null);
  const [searching, setSearching] = useState(false);
  const [deleting, setDeleting] = useState(null);

  const fetchDashboard = useCallback(async () => {
    try {
      const res = await getDashboard();
      setData(res.data.dashboard);
    } catch {
      // handle
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchDashboard(); }, [fetchDashboard]);

  const handleSearch = async (e) => {
    e.preventDefault();
    const params = {};
    if (searchQuery.topic) params.topic = searchQuery.topic;
    if (searchQuery.difficultyLevel) params.difficultyLevel = searchQuery.difficultyLevel;
    if (searchQuery.startDate) params.startDate = searchQuery.startDate;
    if (searchQuery.endDate) params.endDate = searchQuery.endDate;
    if (!Object.keys(params).length) { setSearchResults(null); return; }
    setSearching(true);
    try {
      const res = await searchJournals(params);
      setSearchResults(res.data.journals);
    } catch (err) {
      if (err.response?.status === 404) setSearchResults([]);
    } finally {
      setSearching(false);
    }
  };

  const clearSearch = () => {
    setSearchQuery({ topic: "", difficultyLevel: "", startDate: "", endDate: "" });
    setSearchResults(null);
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this journal entry?")) return;
    setDeleting(id);
    try {
      await deleteJournal(id);
      fetchDashboard();
      if (searchResults) setSearchResults(searchResults.filter((j) => j._id !== id));
    } finally {
      setDeleting(null);
    }
  };

  const displayJournals = searchResults !== null ? searchResults : data?.recentTopics;

  if (loading) return <Loader fullScreen />;

  const total = data?.productivityOverview
    ? data.productivityOverview.easy + data.productivityOverview.medium + data.productivityOverview.hard
    : 1;

  return (
    <div className="dashboard-page">
      <div className="dashboard-hero">
        <div>
          <h1>Good {new Date().getHours() < 12 ? "morning" : new Date().getHours() < 17 ? "afternoon" : "evening"}, <em>{user?.name?.split(" ")[0]}</em> ✦</h1>
          <p>Here's a snapshot of your learning progress.</p>
        </div>
        <Link to="/journal/new" className="btn-primary">+ New Entry</Link>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <StatCard label="Total Entries" value={data?.totalEntries ?? 0} icon="📓" />
        <StatCard label="Total Hours" value={`${data?.totalHours ?? 0}h`} icon="⏱" />
        <StatCard label="This Week" value={data?.weeklyEntries ?? 0} icon="📅" sub="entries" />
        <StatCard label="Hard Topics" value={data?.productivityOverview?.hard ?? 0} icon="🔥" />
      </div>

      {/* Difficulty Breakdown */}
      {data?.productivityOverview && (
        <div className="section">
          <h2 className="section-title">Difficulty Breakdown</h2>
          <div className="difficulty-bars">
            {[
              { key: "easy", label: "Easy", color: "bar-easy" },
              { key: "medium", label: "Medium", color: "bar-medium" },
              { key: "hard", label: "Hard", color: "bar-hard" },
            ].map(({ key, label, color }) => {
              const val = data.productivityOverview[key] || 0;
              const pct = total ? Math.round((val / total) * 100) : 0;
              return (
                <div key={key} className="diff-row">
                  <span className="diff-label">{label}</span>
                  <div className="diff-track">
                    <div className={`diff-fill ${color}`} style={{ width: `${pct}%` }}></div>
                  </div>
                  <span className="diff-count">{val}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Search & Filter */}
      <div className="section">
        <h2 className="section-title">Search & Filter</h2>
        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            placeholder="Search by topic…"
            value={searchQuery.topic}
            onChange={(e) => setSearchQuery({ ...searchQuery, topic: e.target.value })}
            className="search-input"
          />
          <select
            value={searchQuery.difficultyLevel}
            onChange={(e) => setSearchQuery({ ...searchQuery, difficultyLevel: e.target.value })}
            className="search-select"
          >
            <option value="">All levels</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
          <input type="date" value={searchQuery.startDate} onChange={(e) => setSearchQuery({ ...searchQuery, startDate: e.target.value })} className="search-input date-input" />
          <input type="date" value={searchQuery.endDate} onChange={(e) => setSearchQuery({ ...searchQuery, endDate: e.target.value })} className="search-input date-input" />
          <button type="submit" className="btn-secondary" disabled={searching}>{searching ? "…" : "Search"}</button>
          {searchResults !== null && <button type="button" className="btn-ghost" onClick={clearSearch}>Clear</button>}
        </form>
      </div>

      {/* Journal List */}
      <div className="section">
        <h2 className="section-title">
          {searchResults !== null ? `Results (${searchResults.length})` : "Recent Entries"}
        </h2>
        {displayJournals?.length === 0 && (
          <div className="empty-state">
            <span>📭</span>
            <p>{searchResults !== null ? "No journals match your search." : "No entries yet. Start your first one!"}</p>
            {searchResults === null && <Link to="/journal/new" className="btn-primary inline">Create Entry</Link>}
          </div>
        )}
        <div className="journal-list">
          {displayJournals?.map((j) => (
            <div key={j._id} className="journal-card">
              <div className="journal-card-header">
                <div>
                  <h3>{j.topicName}</h3>
                  <span className={`diff-tag ${DIFF_COLORS[j.difficultyLevel] || "tag-easy"}`}>{j.difficultyLevel}</span>
                </div>
                <span className="journal-duration">{j.studyDuration}h</span>
              </div>
              <p className="journal-desc">{j.description}</p>
              <div className="journal-card-footer">
                <span className="journal-date">{new Date(j.createdAt).toLocaleDateString()}</span>
                <div className="journal-actions">
                  <button className="action-btn edit" onClick={() => navigate(`/journal/edit/${j._id}`)}>Edit</button>
                  <button className="action-btn delete" onClick={() => handleDelete(j._id)} disabled={deleting === j._id}>
                    {deleting === j._id ? "…" : "Delete"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;