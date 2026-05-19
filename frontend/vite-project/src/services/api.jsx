import axios from "axios";

const api = axios.create({
  baseURL: "https://fs-sarthak-journal-project.vercel.app/api",
  withCredentials: true,
});

// AUTH
export const registerUser = (data) => api.post("/auth/register", data);
export const loginUser = (data) => api.post("/auth/login", data);
export const logoutUser = () => api.post("/auth/logout");
export const getMe = () => api.get("/auth/me");
export const forgotPassword = (data) => api.post("/auth/forgot-password", data);
export const updatePassword = (userId, data) => api.post(`/auth/update-password/${userId}`, data);

// JOURNAL
export const createJournal = (data) => api.post("/journal/create", data);
export const getAllJournals = () => api.get("/journal");
export const getSingleJournal = (id) => api.get(`/journal/${id}`);
export const deleteJournal = (id) => api.post(`/journal/delete/${id}`);
export const updateJournal = (id, data) => api.post(`/journal/update/${id}`, data);

// DASHBOARD
export const getDashboard = () => api.get("/dashboard");
export const searchJournals = (params) => api.get("/dashboard/search", { params });

// PROFILE
export const getProfile = () => api.get("/profile/me");
export const updateProfile = (data) => api.post("/profile/update", data);
export const changePassword = (data) => api.post("/profile/change-password", data);
export const uploadProfilePic = (formData) =>
  api.post("/profile/upload-photo", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export default api;