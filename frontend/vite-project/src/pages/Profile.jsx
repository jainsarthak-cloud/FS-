import { useState, useEffect, useRef } from "react";
import { useDispatch } from "react-redux";
import { setUser } from "../features/user/userSlice";
import { getProfile, updateProfile, changePassword, uploadProfilePic } from "../services/api";
import Loader from "../components/Loader";

const Profile = () => {
  const dispatch = useDispatch();
  const fileRef = useRef();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState("info");

  // Info form
  const [infoForm, setInfoForm] = useState({ name: "", email: "" });
  const [infoLoading, setInfoLoading] = useState(false);
  const [infoMsg, setInfoMsg] = useState({ type: "", text: "" });

  // Password form
  const [passForm, setPassForm] = useState({ oldPassword: "", newPassword: "", confirm: "" });
  const [passLoading, setPassLoading] = useState(false);
  const [passMsg, setPassMsg] = useState({ type: "", text: "" });

  // Photo
  const [photoLoading, setPhotoLoading] = useState(false);
  const [photoMsg, setPhotoMsg] = useState({ type: "", text: "" });

  useEffect(() => {
    getProfile()
      .then((res) => {
        setProfile(res.data.user);
        setInfoForm({ name: res.data.user.name, email: res.data.user.email });
      })
      .finally(() => setLoading(false));
  }, []);

  const handleInfoSubmit = async (e) => {
    e.preventDefault();
    setInfoLoading(true);
    setInfoMsg({ type: "", text: "" });
    try {
      const res = await updateProfile(infoForm);
      setProfile(res.data.user);
      dispatch(setUser(res.data.user));
      setInfoMsg({ type: "success", text: "Profile updated successfully!" });
    } catch (err) {
      setInfoMsg({ type: "error", text: err.response?.data?.message || "Update failed" });
    } finally {
      setInfoLoading(false);
    }
  };

  const handlePassSubmit = async (e) => {
    e.preventDefault();
    setPassMsg({ type: "", text: "" });
    if (passForm.newPassword.length < 6) return setPassMsg({ type: "error", text: "Password must be at least 6 characters" });
    if (passForm.newPassword !== passForm.confirm) return setPassMsg({ type: "error", text: "Passwords do not match" });
    setPassLoading(true);
    try {
      await changePassword({ oldPassword: passForm.oldPassword, newPassword: passForm.newPassword });
      setPassForm({ oldPassword: "", newPassword: "", confirm: "" });
      setPassMsg({ type: "success", text: "Password changed successfully!" });
    } catch (err) {
      setPassMsg({ type: "error", text: err.response?.data?.message || "Failed to change password" });
    } finally {
      setPassLoading(false);
    }
  };

  const handlePhotoChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setPhotoLoading(true);
    setPhotoMsg({ type: "", text: "" });
    const formData = new FormData();
    formData.append("image", file);
    try {
      const res = await uploadProfilePic(formData);
      setProfile((p) => ({ ...p, profilePic: res.data.profilePic }));
      setPhotoMsg({ type: "success", text: "Photo updated!" });
    } catch {
      setPhotoMsg({ type: "error", text: "Failed to upload photo" });
    } finally {
      setPhotoLoading(false);
    }
  };

  if (loading) return <Loader fullScreen />;

  const initials = profile?.name?.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);

  return (
    <div className="profile-page">
      <div className="profile-hero">
        <div className="avatar-wrap">
          {profile?.profilePic ? (
            <img src={profile.profilePic} alt="Profile" className="avatar-img" />
          ) : (
            <div className="avatar-placeholder">{initials}</div>
          )}
          <button className="avatar-edit-btn" onClick={() => fileRef.current.click()} disabled={photoLoading}>
            {photoLoading ? "⏳" : "📷"}
          </button>
          <input ref={fileRef} type="file" accept="image/*" onChange={handlePhotoChange} style={{ display: "none" }} />
        </div>
        <div>
          <h1>{profile?.name}</h1>
          <p className="profile-email">{profile?.email}</p>
          {photoMsg.text && <div className={`alert alert-${photoMsg.type}`}>{photoMsg.text}</div>}
        </div>
      </div>

      <div className="profile-tabs">
        <button className={`tab-btn ${tab === "info" ? "active" : ""}`} onClick={() => setTab("info")}>Profile Info</button>
        <button className={`tab-btn ${tab === "password" ? "active" : ""}`} onClick={() => setTab("password")}>Change Password</button>
      </div>

      <div className="profile-content">
        {tab === "info" && (
          <form onSubmit={handleInfoSubmit} className="journal-form">
            {infoMsg.text && <div className={`alert alert-${infoMsg.type}`}>{infoMsg.text}</div>}
            <div className="field">
              <label>Full name</label>
              <input
                type="text"
                value={infoForm.name}
                onChange={(e) => setInfoForm({ ...infoForm, name: e.target.value })}
                placeholder="Your name"
              />
            </div>
            <div className="field">
              <label>Email address</label>
              <input
                type="email"
                value={infoForm.email}
                onChange={(e) => setInfoForm({ ...infoForm, email: e.target.value })}
                placeholder="your@email.com"
              />
            </div>
            <div className="form-actions">
              <button type="submit" className="btn-primary" disabled={infoLoading}>
                {infoLoading ? <span className="btn-loader"></span> : "Save Changes"}
              </button>
            </div>
          </form>
        )}

        {tab === "password" && (
          <form onSubmit={handlePassSubmit} className="journal-form">
            {passMsg.text && <div className={`alert alert-${passMsg.type}`}>{passMsg.text}</div>}
            <div className="field">
              <label>Current password</label>
              <input
                type="password"
                value={passForm.oldPassword}
                onChange={(e) => setPassForm({ ...passForm, oldPassword: e.target.value })}
                placeholder="••••••••"
              />
            </div>
            <div className="field">
              <label>New password</label>
              <input
                type="password"
                value={passForm.newPassword}
                onChange={(e) => setPassForm({ ...passForm, newPassword: e.target.value })}
                placeholder="Minimum 6 characters"
              />
            </div>
            <div className="field">
              <label>Confirm new password</label>
              <input
                type="password"
                value={passForm.confirm}
                onChange={(e) => setPassForm({ ...passForm, confirm: e.target.value })}
                placeholder="Repeat new password"
              />
            </div>
            <div className="form-actions">
              <button type="submit" className="btn-primary" disabled={passLoading}>
                {passLoading ? <span className="btn-loader"></span> : "Change Password"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default Profile;