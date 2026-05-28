import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ element, roleRequired }) => {
  const role = localStorage.getItem("role");

  if (!role) {
    return <Navigate to="/login" />;
  }

  if (role !== roleRequired) {
    return <Navigate to="/" />;
  }

  return element;
};

export default ProtectedRoute;
