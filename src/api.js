import axios from "axios";

const API = axios.create({
  baseURL: "https://your-fake-baseurl.com",
});

// Interceptor لو فيه توكن
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

// Functions
export const login = (data) => API.post("/auth/Login", data);
export const register = (data) => API.post("/auth/register", data);
export const sendContact = (data) => API.post("/Contact/send", data);
export const getPackages = () => API.get("/Packages/GetAll");
export const getActivePackages = () => API.get("/Packages/active");
export const subscribe = (data) => API.post("/Subscriptions/subscribe", data);
export const payMonthly = (id, data) => API.post(`/Subscriptions/${id}/pay-monthly`, data);
export const getProjects = () => API.get("/Projects/my");
export const createProject = (data) => API.post("/Projects/Create", data);
export const getPayments = () => API.get("/Payments/my");

// 🔥 مهم: export default API لو عايز تستخدمه زي القديم
export default API;