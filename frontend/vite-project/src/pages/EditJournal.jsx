import { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { getSingleJournal, updateJournal } from "../services/api";
import { validateJournal } from "../utils/validators";
import Loader from "../components/Loader";

const DIFFICULTIES = ["Easy", "Medium", "Hard"];

const EditJournal = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ topicName: "", description: "", studyDuration: "", difficultyLevel: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [apiError, setApiError] = useState("");

  useEffect(() => {
    getSingleJournal(id)
      .then((res) => {
        const j = res.data.journal;
        setForm({
          topicName: j.topicName,
          description: j.description,
          studyDuration: j.studyDuration,
          difficultyLevel: j.difficultyLevel,
        });
      })
      .catch(() => setApiError("Journal not found"))
      .finally(() => setLoading(false));
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validateJournal(form);
    if (Object.keys(errs).length) return setErrors(errs);
    setSaving(true);
    try {
      await updateJournal(id, form);
      navigate("/dashboard");
    } catch (err) {
      setApiError(err.response?.data?.message || "Failed to update journal");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loader fullScreen />;

  return (
    <div className="journal-page">
      <div className="journal-page-header">
        <Link to="/dashboard" className="back-link">← Dashboard</Link>
        <h1>Edit Entry <span>✦</span></h1>
        <p>Update your study record</p>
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
          <button type="submit" className="btn-primary" disabled={saving}>
            {saving ? <span className="btn-loader"></span> : "Update Entry"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditJournal;