import axios from "axios";
import { useLoadingStore } from "@/stores/useLoadingStore";
import { useAuthStore } from "@/stores/useAuthStore";

export const baseApi = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL,
  timeout: 5000,
});

baseApi.interceptors.request.use((config) => {
  useLoadingStore.getState().setLoading(true);
  const token = useAuthStore.getState().accessToken;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

baseApi.interceptors.response.use(
  (response) => {
    useLoadingStore.getState().setLoading(false);
    return response;
  },
  async (error) => {
    useLoadingStore.getState().setLoading(false);
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      const refreshToken = useAuthStore.getState().refreshToken;

      if (refreshToken) {
        try {
          const { data } = await axios.post(
            `${import.meta.env.VITE_BACKEND_URL}/auth/refresh`,
            { refreshToken, expiresInMins: 60 }
          );
          useAuthStore.getState().setAuth(data);
          originalRequest.headers.Authorization = `Bearer ${data.accessToken}`;
          return baseApi(originalRequest);
        } catch {
          useAuthStore.getState().logout();
          window.location.href = "/login";
        }
      }
    }
    return Promise.reject(error);
  }
);
