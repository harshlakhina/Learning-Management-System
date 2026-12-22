export type UserRole = "student" | "instructor" | "super_admin" | "admin";
export type UserStatus =
  | "active"
  | "inactive"
  | "pending"
  | "suspended"
  | "banned";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  bio?: string;
  phone?: string;
  status?: UserStatus;
  dateOfBirth?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface SignupData {
  name: string;
  email: string;
  password: string;
  role?: UserRole;
}

export type AuthResponse = ApiResponse<{
  user: User;
  token: string;
}>;

export interface InstructorApplicationData {
  bio: string;
  expertiseAreas?: string[];
  experienceYears?: number;
  education?: string;
  portfolioUrl?: string;
  linkedInUrl?: string;
  githubUrl?: string;
}
