import axios from "axios";

const API_BASE_URL = "http://10.131.220.243/raffy-login-backend/api.php";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true, // ensure cookies (PHP session) are sent/received
});

export const loginAPI = {
    login: ({ email, password }) => api.post('?path=login', { email, password }),
    logout: () => api.post('?path=logout'),
};

export default api;