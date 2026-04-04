import React from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import CookieConsent from "./components/CookieConsent";
import Home from "./pages/Home";
import CompanyPage from "./pages/CompanyPage";
import ImpressumDatenschutz from "./pages/ImpressumCompany";
import Contact from "./pages/Contact";
import { Toaster } from "./components/ui/sonner";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/:companyId" element={<CompanyPage />} />
          <Route path="/kontakt" element={<Contact />} />
          <Route path="/impressum/:companyId" element={<ImpressumDatenschutz />} />
          <Route path="/impressum" element={<ImpressumDatenschutz />} />
          <Route path="/datenschutz" element={<ImpressumDatenschutz />} />
        </Routes>
        <Footer />
        <CookieConsent />
        <Toaster />
      </BrowserRouter>
    </div>
  );
}

export default App;
