import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';

const About = () => {
  const entrepreneurImages = [
    'https://customer-assets.emergentagent.com/job_gruppe-osnabrueck/artifacts/tyz0xdgq_ich.jpeg',
    'https://customer-assets.emergentagent.com/job_gruppe-osnabrueck/artifacts/sfx7w575_ich2.jpeg',
    'https://customer-assets.emergentagent.com/job_gruppe-osnabrueck/artifacts/22g2bs60_ich3.jpeg',
    'https://customer-assets.emergentagent.com/job_gruppe-osnabrueck/artifacts/l2kix40a_ich4.jpeg'
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Über immoriya – Unternehmerische Immobilienkompetenz
            </h1>
            <p className="text-xl text-gray-700 leading-relaxed">
              Wir verbinden Projektentwicklung, Sanierung, Verwaltung und Handel unter einem Dach und schaffen nachhaltige Immobilienwerte in Osnabrück.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Unsere Geschichte
              </h2>
              <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
                <p>
                  immoriya Projektentwicklung GmbH wurde mit der Vision gegründet, die gesamte Wertschöpfungskette von Immobilien unter einem strategisch geführten Dach zu vereinen.
                </p>
                <p>
                  Was als fokussierte Projektentwicklung begann, hat sich zu einer diversifizierten Immobiliengruppe entwickelt, die heute alle Phasen des Immobilien-Lebenszyklus abdeckt – von der ersten Projektidee über die energetische Sanierung bis zur langfristigen Verwaltung.
                </p>
                <p>
                  Durch unsere Holding-Struktur mit spezialisierten Tochtergesellschaften können wir jedes Projekt mit der optimalen Expertise bearbeiten, während wir gleichzeitig Synergien zwischen den Geschäftsbereichen nutzen.
                </p>
                <p>
                  Unser Erfolg basiert auf drei Säulen: tiefes Marktverständnis für Osnabrück und die Region, schnelle und pragmatische Entscheidungen sowie ein starkes Netzwerk aus verlässlichen Partnern.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {entrepreneurImages.map((img, idx) => (
                <div key={idx} className="relative overflow-hidden rounded-lg shadow-lg aspect-square">
                  <img 
                    src={img}
                    alt={`Geschäftsführerin ${idx + 1}`}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Values Section */}
          <div className="mt-20">
            <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">
              Unsere Werte
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <Card className="text-center border-gray-200 hover:shadow-xl transition-shadow">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-3xl">🎯</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    Unternehmerisch
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    Wir denken langfristig, entscheiden schnell und handeln pragmatisch.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center border-gray-200 hover:shadow-xl transition-shadow">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-3xl">🤝</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    Verlässlich
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    Transparenz, Ehrlichkeit und Partnerschaft auf Augenhöhe.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center border-gray-200 hover:shadow-xl transition-shadow">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-3xl">📍</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    Lokal verwurzelt
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    Osnabrück ist unser Zuhause. Wir kennen den Markt wie kein anderer.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center border-gray-200 hover:shadow-xl transition-shadow">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-3xl">💡</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    Kompetent
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    Expertise in allen Facetten des Immobiliengeschäfts.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Entrepreneur Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <img 
                src={entrepreneurImages[0]}
                alt="Geschäftsführerin"
                className="rounded-lg shadow-2xl w-full"
              />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Führung mit Weitblick
              </h2>
              <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
                <p>
                  An der Spitze von immoriya steht eine erfahrene Unternehmerin, die die Immobilienbranche in Osnabrück aus verschiedenen Perspektiven kennt und versteht.
                </p>
                <p>
                  Ihre Vision: Immobilienprojekte nicht nur zu entwickeln, sondern nachhaltige Werte zu schaffen, die über Generationen Bestand haben. Diese langfristige Perspektive prägt alle Entscheidungen der Unternehmensgruppe.
                </p>
                <p>
                  Durch die persönliche Betreuung auf Geschäftsführungsebene erhalten unsere Kunden und Partner direkten Zugang zu schnellen Entscheidungen und individuellen Lösungen – ohne unnötige Hierarchien oder lange Abstimmungswege.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Approach Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">
            Unsere Arbeitsweise
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-gray-200">
              <CardContent className="p-8">
                <div className="text-5xl font-bold text-blue-600 mb-4">01</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Analyse & Strategie
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Wir analysieren jedes Projekt gründlich, bewerten Potenziale realistisch und entwickeln eine tragfähige Strategie für nachhaltige Wertentwicklung.
                </p>
              </CardContent>
            </Card>

            <Card className="border-gray-200">
              <CardContent className="p-8">
                <div className="text-5xl font-bold text-blue-600 mb-4">02</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Umsetzung
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Mit erfahrenen Partnern und klaren Prozessen setzen wir Projekte termingerecht und in höchster Qualität um – von der Planung bis zur Übergabe.
                </p>
              </CardContent>
            </Card>

            <Card className="border-gray-200">
              <CardContent className="p-8">
                <div className="text-5xl font-bold text-blue-600 mb-4">03</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Betreuung
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Auch nach Projektabschluss bleiben wir Ansprechpartner – ob für die Verwaltung, Optimierung oder neue Vorhaben.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-blue-600 to-blue-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Lernen Sie uns persönlich kennen
          </h2>
          <p className="text-xl mb-8 opacity-95">
            Vereinbaren Sie ein unverbindliches Gespräch und erfahren Sie, wie wir Ihr Immobilienprojekt zum Erfolg führen können.
          </p>
          <Link to="/kontakt">
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
              Gespräch vereinbaren
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;
