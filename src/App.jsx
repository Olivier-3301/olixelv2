import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import SiteVitrinePage from "./pages/SiteVitrinePage";
import SiteCommercialPage from "./pages/SiteCommercialPage";
import VisibilitePage from "./pages/VisibilitePage";
import MaintenancePage from "./pages/MaintenancePage";
import QuiSuisJePage from "./pages/QuiSuisJePage";
import ContactPage from "./pages/ContactPage";
import FaqPage from "./pages/FaqPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/creation-site-vitrine" element={<SiteVitrinePage />} />
          <Route path="/creation-site-commercial" element={<SiteCommercialPage />} />
          <Route path="/visibilite-locale" element={<VisibilitePage />} />
          <Route path="/maintenance" element={<MaintenancePage />} />
          <Route path="/qui-suis-je" element={<QuiSuisJePage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/faq" element={<FaqPage />} />
          {/* Fallback → accueil */}
          <Route path="*" element={<HomePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
