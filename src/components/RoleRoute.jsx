import { Navigate } from "react-router-dom";

export default function RoleRoute({
  children,
  isAuthenticated,
  role,
  allowedRoles,
}) {
  if (!isAuthenticated) {
    return <Navigate to="/" />;
  }

  if (!allowedRoles.includes(role)) {
    return <Navigate to="/unauthorized" />;
  }

  return children;
}