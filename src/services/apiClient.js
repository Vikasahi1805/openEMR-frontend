import axios from "axios";

const apiClient = axios.create({
  baseURL: "/api",
  timeout: 5000
});

export const simulateRequest = (payload, delay = 250) =>
  new Promise((resolve) => {
    window.setTimeout(() => resolve({ data: payload }), delay);
  });

export default apiClient;
