import React from 'react';
import { Navigate } from "react-router-dom";

function ProtectedRouteAdmin({ children }) {

  const adminData = localStorage.getItem("admin");

  // ❌ ماكاينش admin
  if (!adminData) {
    return <Navigate to="/login" replace />;
  }

  try {
    const admin = JSON.parse(adminData);

    // ❌ ماشي admin
    if (admin.role !== "admin") {
      return <Navigate to="/" replace />;
    }

    // ✅ كلشي مزيان
    return children;

  } catch (error) {
    // ❌ data خاسر
    localStorage.removeItem("admin");
    return <Navigate to="/login" replace />;
  }
}

export default ProtectedRouteAdmin;