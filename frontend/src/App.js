import React from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import CookieConsent from "./components/CookieConsent";
import Home from "./pages/Home";
import ServiceDetail from "./pages/ServiceDetail";
import CompanyStructure from "./pages/CompanyStructure";
import Projects from "./pages/Projects";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Impressum from "./pages/Impressum";
import { Toaster } from "./components/ui/sonner";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/:slug" element={<ServiceDetail />} />
          <Route path="/unternehmensgruppe" element={<CompanyStructure />} />
          <Route path="/projekte" element={<Projects />} />
          <Route path="/ueber-uns" element={<About />} />
          <Route path="/kontakt" element={<Contact />} />
          <Route path="/impressum" element={<Impressum />} />
          <Route path="/datenschutz" element={<div className="min-h-screen pt-32 px-4"><div className="max-w-4xl mx-auto"><h1 className="text-4xl font-bold mb-8">Datenschutzerklärung</h1><p className="text-gray-600">Vollständige Datenschutzerklärung folgt in Kürze.</p></div></div>} />
        </Routes>
        <Footer />
        <CookieConsent />
        <Toaster />
      </BrowserRouter>
    </div>
  );
}

export default App;
