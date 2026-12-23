import { BrowserRouter, Routes, Route } from "react-router-dom";

import { Home } from "./pages/Home";
import { HealthCheck } from "./pages/HealthCheck";
import { AuthCallback } from "./pages/AuthCallback";
import Dashboard from "./pages/Dashboard";

import { AuthInitializer } from "./components/AuthInitializer";
import ProtectedRoute from "./components/ProtectedRoute";

import DashboardLayout from "./components/layout/DashboardLayout";

function App() {
  return (
    <BrowserRouter>
      <AuthInitializer />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/health" element={<HealthCheck />} />

        <Route path="/auth/callback" element={<AuthCallback />} />

        <Route element={<ProtectedRoute />}>
          <Route element={<DashboardLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
          </Route>
        </Route>

        <Route
          path="*"
          element={
            <h1 className="p-10 text-center text-2xl">404 - Page Not Found</h1>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
