import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import { SimulationProvider } from "./context/SimulationContext";
import Layout from "./components/Layout";
import Simulator from "./pages/Simulator";
import Analysis from "./pages/Analysis";
import { Toaster } from "sonner";

function App() {
  return (
    <ThemeProvider>
      <SimulationProvider>
        <BrowserRouter>
          <Layout>
            <Routes>
              <Route path="/" element={<Navigate replace to="/simulator" />} />
              <Route path="/simulator" element={<Simulator />} />
              <Route path="/analysis" element={<Analysis />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
          <Toaster richColors position="top-right" theme="system" />
        </BrowserRouter>
      </SimulationProvider>
    </ThemeProvider>
  );
}

export default App;
