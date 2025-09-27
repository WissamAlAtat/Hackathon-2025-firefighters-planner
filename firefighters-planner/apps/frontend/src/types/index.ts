export interface User {
  id: string;
  email: string;
  role: "admin" | "volunteer";
}

export interface AuthResponse {
  access_token: string;
  user: User;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  name: string;
  role: "admin" | "volunteer";
}

export interface Firefighter {
  id: string;
  email: string;
  name: string;
  phone?: string;
  type: "PROFESSIONAL" | "VOLUNTEER";
  competencies: string[];
  maxHours: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Shift {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  type: "DAY" | "NIGHT";
  isGenerated: boolean;
  firefighterId: string;
  firefighter: Firefighter;
  createdAt: string;
  updatedAt: string;
}

export interface Availability {
  id: string;
  firefighterId: string;
  date: string;
  isAvailable: boolean;
  reason?: string;
  firefighter: Firefighter;
  createdAt: string;
  updatedAt: string;
}