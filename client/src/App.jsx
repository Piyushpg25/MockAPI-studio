
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { Home } from "./pages/Home";
import { HealthCheck } from "./pages/HealthCheck";
import { AuthCallback } from "./pages/AuthCallback";
import { AuthInitializer } from "./components/AuthInitializer";


function App() {
  return (
    <BrowserRouter>
      <AuthInitializer />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/health" element={<HealthCheck />} />

        <Route path="/auth/callback" element={<AuthCallback />} />

        

        <Route
          path="*"
          element={
            <h1 className="p-10 text-center text-2xl">
              404 - Page Not Found
            </h1>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;