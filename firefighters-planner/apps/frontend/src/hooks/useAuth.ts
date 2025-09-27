import { useState, useEffect } from "react";
import { api } from "../services/api";
import type { User, LoginRequest, RegisterRequest, AuthResponse } from "../types";

export const useAuthProvider = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // TODO: Remove this when backend is ready - remove mockUser
    const mockUser: User = {
      id: '1',
      email: 'admin@firefighters.com',
      role: 'admin'
    };
    
    setUser(mockUser);
    setIsLoading(false);
    
    // Оригинальный код (закомментирован):
    // const token = localStorage.getItem("token");
    // const userData = localStorage.getItem("user");
    // 
    // if (token && userData) {
    //   try {
    //     setUser(JSON.parse(userData));
    //   } catch (error) {
    //     console.error("Error parsing user data:", error);
    //     localStorage.removeItem("token");
    //     localStorage.removeItem("user");
    //   }
    // }
    // setIsLoading(false);
  }, []);

  const login = async (credentials: LoginRequest) => {
    // TODO: Remove this when backend is ready - remove mockUser
    const mockUser: User = {
      id: '1',
      email: credentials.email,
      role: credentials.email.includes('admin') ? 'admin' : 'volunteer'
      // role: 'volunteer'
    };
    
    setUser(mockUser);
    
    // Оригинальный код (закомментирован):
    // try {
    //   console.log("Attempting login with:", credentials);
    //   const response = await api.post<AuthResponse>("/auth/login", credentials);
    //   console.log("Login response:", response.data);
    //   
    //   const { access_token, user } = response.data;
    //   
    //   localStorage.setItem("token", access_token);
    //   localStorage.setItem("user", JSON.stringify(user));
    //   setUser(user);
    // } catch (error: any) {
    //   console.error("Login error:", error);
    //   if (error.response) {
    //     console.error("Error response:", error.response.data);
    //     console.error("Error status:", error.response.status);
    //   }
    //   throw error;
    // }
  };

  const register = async (data: RegisterRequest) => {
    // TODO: Remove this when backend is ready - remove mockUser
    const mockUser: User = {
      id: Date.now().toString(),
      email: data.email,
      role: data.role
    };
    
    setUser(mockUser);
    
    // TODO: Uncomment this when backend is ready
    // try {
    //   console.log("Attempting registration with:", data);
    //   const response = await api.post<AuthResponse>("/auth/register", data);
    //   console.log("Registration response:", response.data);
    //   
    //   const { access_token, user } = response.data;
    //   
    //   localStorage.setItem("token", access_token);
    //   localStorage.setItem("user", JSON.stringify(user));
    //   setUser(user);
    // } catch (error: any) {
    //   console.error("Registration error:", error);
    //   if (error.response) {
    //     console.error("Error response:", error.response.data);
    //     console.error("Error status:", error.response.status);
    //   }
    //   throw error;
    // }
  };

  const logout = () => {
    setUser(null);
  };

  return {
    user,
    login,
    register,
    logout,
    isLoading,
  };
};