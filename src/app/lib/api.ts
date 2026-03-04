import axios from "axios";
import Cookies from "js-cookie";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
});

// Automatically attach access token to requests
api.interceptors.request.use((config) => {
  const token = Cookies.get("access_token");
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response.status === 401) {
      const refreshToken = Cookies.get("refresh_token");
      if (refreshToken) {
        const res = await axios.post("http://127.0.0.1:8000/oauth/token", {
          grant_type: "refresh_token",
          client_id: process.env.NEXT_PUBLIC_PASSPORT_CLIENT_ID,
          client_secret: process.env.NEXT_PUBLIC_PASSPORT_CLIENT_SECRET,
          refresh_token: refreshToken,
        });
        Cookies.set("access_token", res.data.access_token, { secure: true });
        error.config.headers.Authorization = `Bearer ${res.data.access_token}`;
        return axios(error.config);
      }
    }
    return Promise.reject(error);
  },
);

export default api;
