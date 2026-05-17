import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { createJournal } from "../services/api";
import { validateJournal } from "../utils/validators";

const DIFFICULTIES = ["Easy", "Medium", "Hard"];

const NewJournal = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ topicName: "", description: "", studyDuration: "", difficultyLevel: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validateJournal(form);
    if (Object.keys(errs).length) return setErrors(errs);
    setLoading(true);
    try {
      await createJournal(form);
      navigate("/dashboard");
    } catch (err) {
      setApiError(err.response?.data?.message || "Failed to create journal");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="journal-page">
      <div className="journal-page-header">
        <Link to="/dashboard" className="back-link">← Dashboard</Link>
        <h1>New Entry <span>✦</span></h1>
        <p>Document what you've been learning</p>
      </div>

      {apiError && <div className="alert alert-error">{apiError}</div>}

      <form onSubmit={handleSubmit} className="journal-form">
        <div className={`field ${errors.topicName ? "has-error" : ""}`}>
          <label>Topic / Subject</label>
          <input
            type="text"
            name="topicName"
            value={form.topicName}
            onChange={handleChange}
            placeholder="e.g. Binary Search Trees"
          />
          {errors.topicName && <span className="field-error">{errors.topicName}</span>}
        </div>

        <div className={`field ${errors.description ? "has-error" : ""}`}>
          <label>What did you learn?</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Describe what you studied, key takeaways, notes…"
            rows={5}
          />
          {errors.description && <span className="field-error">{errors.description}</span>}
        </div>

        <div className="form-row">
          <div className={`field ${errors.studyDuration ? "has-error" : ""}`}>
            <label>Study Duration (hours)</label>
            <input
              type="number"
              name="studyDuration"
              value={form.studyDuration}
              onChange={handleChange}
              placeholder="e.g. 2"
              min="0.5"
              step="0.5"
            />
            {errors.studyDuration && <span className="field-error">{errors.studyDuration}</span>}
          </div>

          <div className={`field ${errors.difficultyLevel ? "has-error" : ""}`}>
            <label>Difficulty Level</label>
            <div className="diff-picker">
              {DIFFICULTIES.map((d) => (
                <button
                  key={d}
                  type="button"
                  className={`diff-option ${d.toLowerCase()} ${form.difficultyLevel === d ? "selected" : ""}`}
                  onClick={() => { setForm({ ...form, difficultyLevel: d }); setErrors({ ...errors, difficultyLevel: "" }); }}
                >
                  {d === "Easy" ? "🟢" : d === "Medium" ? "🟡" : "🔴"} {d}
                </button>
              ))}
            </div>
            {errors.difficultyLevel && <span className="field-error">{errors.difficultyLevel}</span>}
          </div>
        </div>

        <div className="form-actions">
          <Link to="/dashboard" className="btn-ghost">Cancel</Link>
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? <span className="btn-loader"></span> : "Save Entry"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default NewJournal;