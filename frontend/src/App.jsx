import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import Services from "./pages/Services.jsx";
import Contact from "./pages/Contact.jsx";
import ProductRouteBot from "./pages/ProductRouteBot.jsx";
import ProductSchoolFlow from "./pages/ProductSchoolFlow.jsx";
import ProductPadhAI from "./pages/ProductPadhAI.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/products/routebot" element={<ProductRouteBot />} />
        <Route path="/products/schoolflow" element={<ProductSchoolFlow />} />
        <Route path="/products/padhai" element={<ProductPadhAI />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
