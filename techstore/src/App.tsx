import { Navigate, Route, Routes } from "react-router-dom";
import DashboardPage from "./pages/DashboardPage";
import LoginPage from "./pages/LoginPage";
import ProductFormPage from "./pages/ProductFormPage";
import RegisterPage from "./pages/RegisterPage";

export default function App() {
  const home = localStorage.getItem("token") ? "/dashboard" : "/login";

  return (
    <Routes>
      <Route path="/" element={<Navigate to={home} replace />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/products/new" element={<ProductFormPage />} />
      <Route path="/products/:id" element={<ProductFormPage />} />
      <Route path="*" element={<Navigate to={home} replace />} />
    </Routes>
  );
}
