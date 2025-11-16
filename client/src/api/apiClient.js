import axios from 'axios';

const baseURL = import.meta.env.VITE_API_BASE || '/';

const api = axios.create({ baseURL });

api.interceptors.response.use(
  (res) => res,
  (err) => {
    // Friendly error messages.
    const msg = err?.response?.data?.error || err.message || 'Request failed.';
    return Promise.reject({ ...err, message: msg });
  }
);

export default api;
