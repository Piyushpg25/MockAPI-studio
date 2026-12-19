
import { BrowserRouter, Routes, Route } from "react-router-dom";

import {Home} from "./pages/Home";
import {HealthCheck} from './pages/HealthCheck';

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />

        <Route
          path="/health"
          element={<HealthCheck />}
        />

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
