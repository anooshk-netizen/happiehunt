// src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import StopPage from "./pages/StopPage";
import PrizePage from "./pages/PrizePage";
import NotFound from "./pages/NotFound";
import StartPage from "./pages/StartPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<StartPage />} />
        <Route path="/stop/:id" element={<StopPage />} />
        <Route path="/prize" element={<PrizePage />} />
        <Route path="*" element={<NotFound />} />
        <Route path="/not-found" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
