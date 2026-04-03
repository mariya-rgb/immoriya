import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { companyStructure } from '../data/mockData';

const CompanyStructure = () => {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Die immoriya Unternehmensgruppe
            </h1>
            <p className="text-xl text-gray-700 leading-relaxed">
              Als strategisch aufgestellte Holding bündeln wir verschiedene Immobilienkompetenzen in spezialisierten Gesellschaften. Diese Struktur ermöglicht es uns, jedes Projekt mit der optimalen Spezialisierung zu bearbeiten, während wir die Synergien zwischen den Geschäftsbereichen strategisch nutzen.
            </p>
          </div>
        </div>
      </section>

      {/* Organizational Chart Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Holding */}
          <div className="mb-16">
            <Card className="border-2 border-blue-600 bg-gradient-to-br from-white to-blue-50">
              <CardContent className="p-12 text-center">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  {companyStructure.holding.name}
                </h2>
                <p className="text-lg text-gray-700 mb-8 max-w-3xl mx-auto">
                  {companyStructure.holding.description}
                </p>
                <div className="inline-block bg-white rounded-lg p-6 shadow-lg">
                  <h3 className="font-semibold text-gray-900 mb-4 text-lg">
                    Direkte operative Tätigkeiten:
                  </h3>
                  <div className="flex flex-wrap justify-center gap-3">
                    {companyStructure.holding.operations.map((op, idx) => (
                      <span key={idx} className="px-4 py-2 bg-blue-600 text-white rounded-full text-sm font-medium">
                        {op}
                      </span>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Subsidiaries */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
              Unsere Tochter- und Beteiligungsgesellschaften
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {companyStructure.subsidiaries.map((subsidiary, idx) => (
                <Card key={idx} className="group hover:shadow-2xl transition-all duration-300 border-gray-200 hover:border-blue-400">
                  <CardContent className="p-8">
                    <div className="flex items-center justify-between mb-6">
                      <span className="px-4 py-2 bg-blue-600 text-white rounded-full text-sm font-bold">
                        {subsidiary.ownership}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                      {subsidiary.name}
                    </h3>
                    <p className="text-gray-700 mb-6 leading-relaxed font-medium">
                      {subsidiary.focus}
                    </p>
                    <div className="border-t border-gray-200 pt-6">
                      <h4 className="font-semibold text-gray-900 mb-4">
                        Leistungen:
                      </h4>
                      <ul className="space-y-3">
                        {subsidiary.services.map((service, serviceIdx) => (
                          <li key={serviceIdx} className="text-gray-600 flex items-start">
                            <span className="text-blue-600 mr-2 font-bold">•</span>
                            {service}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Advantages Section */}
          <div className="mt-20">
            <Card className="bg-gradient-to-br from-gray-50 to-white border-gray-200">
              <CardContent className="p-12">
                <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
                  Vorteile unserer Holding-Struktur
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-3xl font-bold text-white">1</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      Spezialisierung
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      Jede Gesellschaft konzentriert sich auf ihre Kernkompetenz und arbeitet mit höchster Expertise.
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-3xl font-bold text-white">2</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      Synergien
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      Durch die enge Verzahnung der Gesellschaften nutzen wir Synergien optimal aus.
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-3xl font-bold text-white">3</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      Ein Ansprechpartner
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      Sie haben einen zentralen Ansprechpartner für alle Immobilienfragen unter einem Dach.
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-3xl font-bold text-white">4</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      Schnelle Entscheidungen
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      Kurze Wege und klare Strukturen ermöglichen zügige und pragmatische Entscheidungen.
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-3xl font-bold text-white">5</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      Ganzheitliche Betreuung
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      Vom Ankauf über die Entwicklung bis zur Verwaltung – alles aus einer Hand.
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-3xl font-bold text-white">6</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      Lokale Verankerung
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      Als Osnabrücker Unternehmen kennen wir den Markt und die Region wie kein anderer.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-blue-600 to-blue-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Werden Sie Teil unserer Erfolgsgeschichte
          </h2>
          <p className="text-xl mb-8 opacity-95">
            Ob als Kunde, Partner oder Investor – wir freuen uns auf den Austausch mit Ihnen.
          </p>
          <Link to="/kontakt">
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
              Kontakt aufnehmen
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default CompanyStructure;
