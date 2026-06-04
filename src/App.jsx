import { Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";

import LoginPage from "./pages/LoginPage";
import HomePage from "./pages/HomePage";
import DashboardPage from "./pages/DashboardPage";
import NotFoundPage from "./pages/NotFoundPage";
import RoleRoute from "./components/RoleRoute";
import UnauthorizedPage from "./pages/UnauthorizedPage";
import EventPage from "./pages/EventPage";
import BookingForm from "./components/BookingForm";


const useAuth = () => {
  const [auth, setAuth] = useState({
    isAuthenticated: false,
    role: null,
  });

  return {
    ...auth,
    login: (role = "user") => setAuth({ isAuthenticated: true, role }),
    logout: () => setAuth({ isAuthenticated: false, role: null }),
  };
};

const ProtectedRoute = ({ children, isAuthenticated }) =>
  isAuthenticated ? children : <Navigate to="/" />;

export default function App() {
  const auth = useAuth();

  return (
    <Routes>
      <Route path="/" element={<LoginPage login={auth.login} />} />
      
      <Route
        path="/home"
        element={
          <RoleRoute
            isAuthenticated={auth.isAuthenticated}
            role={auth.role}
            allowedRoles={["admin", "user"]}
          >
            <HomePage logout={auth.logout} />
          </RoleRoute>
        }
      />

      <Route
        path="/dashboard"
        element={
          <RoleRoute
            isAuthenticated={auth.isAuthenticated}
            role={auth.role}
            allowedRoles={["admin"]} // ⚠️ ONLY ADMIN
          >
            <DashboardPage logout={auth.logout} />
          </RoleRoute>
        }
      />

      <Route path="/unauthorized" element={<UnauthorizedPage />} />

      <Route path="*" element={<NotFoundPage />} />

      <Route path="/event/:id" element={<EventPage />} />

      <Route path="/booking" element={<BookingForm />} />
    </Routes>
  );
}
