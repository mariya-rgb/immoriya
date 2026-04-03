import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { projects } from '../data/mockData';

const Projects = () => {
  const statusColors = {
    'In Planung': 'bg-blue-100 text-blue-700',
    'In Umsetzung': 'bg-orange-100 text-orange-700',
    'Abgeschlossen': 'bg-green-100 text-green-700'
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Unsere Projekte in Osnabrück
            </h1>
            <p className="text-xl text-gray-700 leading-relaxed">
              Vom denkmalgeschützten Altbau bis zum modernen Neubau – unsere Projekte spiegeln die Vielfalt des Osnabrücker Immobilienmarktes wider. Jedes Objekt wird individuell entwickelt und mit Blick auf langfristige Wertentwicklung realisiert.
            </p>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <Card key={project.id} className="overflow-hidden group hover:shadow-2xl transition-all duration-300 border-gray-200">
                <div className="relative h-72 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4">
                    <span className={`px-4 py-2 ${statusColors[project.status]} backdrop-blur-sm rounded-full text-sm font-semibold`}>
                      {project.status}
                    </span>
                  </div>
                </div>
                <CardContent className="p-8">
                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                    <MapPin className="w-4 h-4" />
                    {project.location}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <span className="text-sm font-semibold text-blue-600">
                      {project.type}
                    </span>
                    <span className="text-sm text-gray-500 font-medium">
                      {project.year}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl font-bold text-blue-600 mb-2">
                {projects.length}+
              </div>
              <div className="text-gray-600 font-medium">
                Aktuelle Projekte
              </div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-blue-600 mb-2">
                {projects.filter(p => p.status === 'Abgeschlossen').length}
              </div>
              <div className="text-gray-600 font-medium">
                Abgeschlossene Projekte
              </div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-blue-600 mb-2">
                {projects.filter(p => p.status === 'In Umsetzung').length}
              </div>
              <div className="text-gray-600 font-medium">
                In Umsetzung
              </div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-blue-600 mb-2">
                {projects.filter(p => p.status === 'In Planung').length}
              </div>
              <div className="text-gray-600 font-medium">
                In Planung
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Types Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">
            Unsere Projektschwerpunkte
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center hover:shadow-xl transition-shadow border-gray-200">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🏗️</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Projektentwicklung
                </h3>
                <p className="text-gray-600">
                  Von der Idee bis zur Realisierung
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-xl transition-shadow border-gray-200">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🏠</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Neubau
                </h3>
                <p className="text-gray-600">
                  Moderne Wohn- und Gewerbeimmobilien
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-xl transition-shadow border-gray-200">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🔧</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Sanierung
                </h3>
                <p className="text-gray-600">
                  Werterhalt und Wertsteigerung
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-xl transition-shadow border-gray-200">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">⚡</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Energetische Sanierung
                </h3>
                <p className="text-gray-600">
                  Nachhaltige Modernisierung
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
            Ihr Projekt ist unser nächstes Erfolgsprojekt
          </h2>
          <p className="text-xl mb-8 opacity-95">
            Lassen Sie uns gemeinsam Ihre Immobilienvision Wirklichkeit werden lassen.
          </p>
          <Link to="/kontakt">
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
              Projekt besprechen
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Projects;
