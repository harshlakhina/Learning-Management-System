import axios from "axios";
import api from "@/lib/api";
import {
  AuthResponse,
  InstructorApplicationData,
  LoginData,
  SignupData,
} from "@/lib/types";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export const authApiInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const authApi = {
  login: async (data: LoginData): Promise<AuthResponse> => {
    const response = await authApiInstance.post("/auth/login", data);
    return response.data;
  },

  signup: async (data: SignupData): Promise<AuthResponse> => {
    const response = await authApiInstance.post("/auth/signup", data);
    return response.data;
  },

  googleLogin: async (role?: "student" | "instructor"): Promise<void> => {
    const url = role
      ? `${API_BASE_URL}/auth/google?role=${role}`
      : `${API_BASE_URL}/auth/google`;

    window.location.href = url;
  },

  getCurrentUser: async (): Promise<AuthResponse> => {
    const response = await api.get("/auth/me");
    return response.data;
  },

  logout: async (): Promise<void> => {
    await api.post("/auth/logout");
  },

  //apply for instructor role
  applyinstructor: async (
    data: InstructorApplicationData,
  ): Promise<AuthResponse> => {
    const response = await api.post("auth/apply-instructor");
    return response.data;
  },
};
