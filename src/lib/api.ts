import axios, {
  AxiosInstance,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from "axios";
import {
  getAccessToken,
  getRefreshToken,
  setTokens,
  clearTokens,
} from "./auth-utils";

// Create axios instance
const api: AxiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api/v1",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    // Get token from localStorage
    const token = getAccessToken();

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle token refresh
api.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error: any) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = getRefreshToken();
        if (refreshToken) {
          const response = await axios.post(
            `${process.env.NEXT_PUBLIC_API_URL}/auth/refresh`,
            {
              refreshToken: refreshToken,
            }
          );

          const { token, refreshToken: newRefreshToken } = response.data;
          // Update tokens
          setTokens({ accessToken: token, refreshToken: newRefreshToken });
          originalRequest.headers.Authorization = `Bearer ${token}`;
          return api(originalRequest);
        }
      } catch (refreshError) {
        // Refresh failed, clear tokens and redirect to login
        clearTokens();
        window.location.href = "/auth/login";
      }
    }

    return Promise.reject(error);
  }
);

// API functions
export const apiClient = {
  // Auth endpoints
  auth: {
    login: (credentials: { email: string; password: string }) =>
      api.post("/auth/login", credentials),
    register: (userData: { email: string; password: string; role: string }) =>
      api.post("/auth/register", userData),
    logout: () => api.post("/auth/logout"),
    refreshToken: () => api.post("/auth/refresh"),
    forgotPassword: (email: string) =>
      api.post("/auth/forgot-password", { email }),
    resetPassword: (token: string, password: string) =>
      api.post("/auth/reset-password", { token, password }),
  },

  // User endpoints
  user: {
    getProfile: () => api.get("/user/profile"),
    updateProfile: (data: any) => api.put("/user/profile", data),
    deleteAccount: () => api.delete("/user/account"),
    changePassword: (data: { currentPassword: string; newPassword: string }) =>
      api.put("/user/change-password", data),
  },

  // Profile endpoints
  profile: {
    get: () => api.get("/profile"),
    create: (data: any) => api.post("/profile", data),
    update: (data: any) => api.put("/profile", data),
    delete: () => api.delete("/profile"),
  },

  // Job endpoints
  job: {
    getAll: (params?: any) => api.get("/job", { params }),
    getById: (id: string) => api.get(`/job/${id}`),
    create: (data: any) => api.post("/job", data),
    update: (id: string, data: any) => api.put(`/job/${id}`, data),
    delete: (id: string) => api.delete(`/job/${id}`),
    search: (query: string, filters?: any) =>
      api.get("/job/search", { params: { q: query, ...filters } }),
  },

  // Company endpoints
  company: {
    getAll: (params?: any) => api.get("/company", { params }),
    getById: (id: string) => api.get(`/company/${id}`),
    create: (data: any) => api.post("/company", data),
    update: (id: string, data: any) => api.put(`/company/${id}`, data),
    delete: (id: string) => api.delete(`/company/${id}`),
    getJobs: (id: string, params?: any) =>
      api.get(`/company/${id}/jobs`, { params }),
    addMember: (id: string, userData: any) =>
      api.post(`/company/${id}/members`, userData),
    removeMember: (id: string, userId: string) =>
      api.delete(`/company/${id}/members/${userId}`),
  },

  // Application endpoints
  application: {
    getAll: (params?: any) => api.get("/application", { params }),
    getById: (id: string) => api.get(`/application/${id}`),
    create: (data: any) => api.post("/application", data),
    update: (id: string, data: any) => api.put(`/application/${id}`, data),
    delete: (id: string) => api.delete(`/application/${id}`),
    getByJob: (jobId: string, params?: any) =>
      api.get(`/application/job/${jobId}`, { params }),
    updateStatus: (id: string, status: string) =>
      api.put(`/application/${id}/status`, { status }),
  },

  // Resume endpoints
  resume: {
    getAll: () => api.get("/resume"),
    getById: (id: string) => api.get(`/resume/${id}`),
    create: (data: FormData) =>
      api.post("/resume", data, {
        headers: { "Content-Type": "multipart/form-data" },
      }),
    update: (id: string, data: any) => api.put(`/resume/${id}`, data),
    delete: (id: string) => api.delete(`/resume/${id}`),
    setDefault: (id: string) => api.put(`/resume/${id}/default`),
    download: (id: string) =>
      api.get(`/resume/${id}/download`, { responseType: "blob" }),
  },

  // Upload endpoints
  upload: {
    single: (file: File, type: string = "resume") => {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("type", type);
      return api.post("/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
    },
    multiple: (files: File[], type: string = "resume") => {
      const formData = new FormData();
      files.forEach((file) => formData.append("files", file));
      formData.append("type", type);
      return api.post("/upload/multiple", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
    },
  },

  // Stats endpoints
  stats: {
    getDashboard: () => api.get("/stats/dashboard"),
    getJobSeeker: () => api.get("/stats/job-seeker"),
    getEmployer: () => api.get("/stats/employer"),
    getAdmin: () => api.get("/stats/admin"),
  },

  // Search endpoints
  search: {
    jobs: (query: string, filters?: any) =>
      api.get("/search/jobs", { params: { q: query, ...filters } }),
    companies: (query: string, filters?: any) =>
      api.get("/search/companies", { params: { q: query, ...filters } }),
    global: (query: string) => api.get("/search", { params: { q: query } }),
  },
};

export default api;
