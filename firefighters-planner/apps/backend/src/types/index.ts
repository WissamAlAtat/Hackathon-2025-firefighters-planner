export interface User {
    id: string;
    email: string;
    password: string;
    role: "admin" | "volunteer";
    firefighterId: string | null;
    createdAt: string;
    updatedAt: string;
  }
  
  export interface AuthResponse {
    access_token: string;
    user: {
      id: string;
      email: string;
      role: string;
    };
  }
  
  export enum FirefighterType {
    PROFESSIONAL = "PROFESSIONAL",
    VOLUNTEER = "VOLUNTEER",
  }
  
  export enum Competency {
    AMBULANCE = "AMBULANCE",
    INCENDIE = "INCENDIE",
    BOTH = "BOTH",
  }
  
  export interface Firefighter {
    id: string;
    email: string;
    name: string;
    phone?: string;
    type: FirefighterType;
    competencies: Competency[];
    maxHours: number;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
  }
  
  export enum ShiftType {
    DAY = "DAY",
    NIGHT = "NIGHT",
  }
  
  export interface Shift {
    id: string;
    date: string;
    startTime: string;
    endTime: string;
    type: ShiftType;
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
  
  // DTO for creating Availability without firefighter
  export interface CreateAvailabilityDto {
    firefighterId: string;
    date: string;
    isAvailable: boolean;
    reason?: string;
  }