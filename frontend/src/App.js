import React from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import CookieConsent from "./components/CookieConsent";
import Home from "./pages/Home";
import CompanyPage from "./pages/CompanyPage";
import ImpressumCompany from "./pages/ImpressumCompany";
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
          <Route path="/impressum/:companyId" element={<ImpressumCompany />} />
          <Route path="/impressum" element={<ImpressumCompany />} />
          <Route path="/datenschutz" element={<div className="min-h-screen pt-32 px-4"><div className="max-w-4xl mx-auto"><h1 className="text-4xl font-bold mb-8">Datenschutzerklärung</h1><p className="text-gray-600 mb-4">Vollständige Datenschutzerklärung folgt in Kürze.</p><a href="/" className="text-blue-600 hover:underline">← Zurück zur Startseite</a></div></div>} />
        </Routes>
        <Footer />
        <CookieConsent />
        <Toaster />
      </BrowserRouter>
    </div>
  );
}

export default App;
