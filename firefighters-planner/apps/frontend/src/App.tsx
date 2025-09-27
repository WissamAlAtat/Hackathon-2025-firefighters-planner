import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import LoginForm from "./components/LoginForm";
import RegisterForm from "./components/RegisterForm";
import AdminDashboard from "./components/AdminDashboard";
import VolunteerDashboard from "./components/VolunteerDashboard";

const AppContent: React.FC = () => {
  const { user, isLoading } = useAuth();
  const navigate = useNavigate();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <Routes>
      <Route 
        path="/login" 
        element={!user ? <LoginForm onSwitchToRegister={() => navigate("/register")} /> : <Navigate to="/" />} 
      />
      <Route 
        path="/register" 
        element={!user ? <RegisterForm onSwitchToLogin={() => navigate("/login")} /> : <Navigate to="/" />} 
      />
      <Route 
        path="/" 
        element={
          user ? (user.role === "admin" ? <AdminDashboard /> : <VolunteerDashboard />) : <Navigate to="/login" />
        } 
      />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <Router 
        future={{ 
          v7_relativeSplatPath: true,
          v7_startTransition: true,
          // v7_fetcherPersist: true,  
          // v7_normalizeFormMethod: true,
          // v7_partialHydration: true,
          // v7_skipActionErrorRevalidation: true
        }}
      >
        <AppContent />
      </Router>
    </AuthProvider>
  );
};

export default App;