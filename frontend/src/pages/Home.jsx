import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Home as HomeIcon, Wrench, Zap, Triangle, TrendingUp, Building, Users, Target, MapPin, Layers, Handshake } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { services, companyStructure, whyImmoriya, projects } from '../data/mockData';

const Home = () => {
  const iconMap = {
    Building2, Home: HomeIcon, Wrench, Zap, Triangle, TrendingUp, Building, Users, Target, MapPin, Layers, Handshake
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1698949042517-875f7493ffe2?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1ODh8MHwxfHNlYXJjaHwyfHxtb2Rlcm4lMjBhcmNoaXRlY3R1cmUlMjBidWlsZGluZyUyMGdlcm1hbnl8ZW58MHx8fHwxNzc1MjQ2OTQ0fDA&ixlib=rb-4.1.0&q=85"
            alt="Modern Architecture"
            className="w-full h-full object-cover opacity-10"
          />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            Immobilienwerte entwickeln.<br />Sanieren. Verwalten.<br />
            <span className="text-blue-600">In Osnabrück.</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-700 mb-12 max-w-4xl mx-auto leading-relaxed">
            immoriya vereint als Holding strategische Projektentwicklung, energetische Sanierung und professionelle Bestandsverwaltung unter einem Dach. Mit lokaler Marktkenntnis und unternehmerischer Entscheidungskraft schaffen wir nachhaltige Immobilienwerte in Osnabrück und Umgebung.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/kontakt">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg">
                Projekt anfragen
              </Button>
            </Link>
            <Link to="/kontakt">
              <Button size="lg" variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-6 text-lg">
                Immobilie anbieten
              </Button>
            </Link>
            <a href="https://energiya.immoriya.de" target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-50 px-8 py-6 text-lg">
                Energiya entdecken
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Unsere Leistungen in Osnabrück
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Von der Projektentwicklung bis zur Verwaltung – alle Immobilienkompetenze n unter einem Dach.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service) => {
              const Icon = iconMap[service.icon];
              return (
                <Card key={service.id} className="group hover:shadow-xl transition-all duration-300 border-gray-200 hover:border-blue-400">
                  <CardContent className="p-8">
                    <div className="w-14 h-14 bg-blue-50 rounded-lg flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors">
                      <Icon className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {service.shortDescription}
                    </p>
                    <ul className="space-y-2 mb-6">
                      {service.features.slice(0, 3).map((feature, idx) => (
                        <li key={idx} className="text-sm text-gray-600 flex items-start">
                          <span className="text-blue-600 mr-2">•</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Link to={`/${service.slug}`} className="inline-flex items-center text-blue-600 font-medium hover:text-blue-700 transition-colors">
                      Mehr erfahren
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Company Structure Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Die immoriya Gruppe – Kompetenz unter einem Dach
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Als strategisch aufgestellte Holding bündeln wir verschiedene Immobilienkompetenzen in spezialisierten Gesellschaften.
            </p>
          </div>

          {/* Holding Card */}
          <div className="mb-12">
            <Card className="border-2 border-blue-600 bg-white">
              <CardContent className="p-10 text-center">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {companyStructure.holding.name}
                </h3>
                <p className="text-gray-600 mb-4">
                  {companyStructure.holding.description}
                </p>
                <div className="flex flex-wrap justify-center gap-3 mt-6">
                  {companyStructure.holding.operations.map((op, idx) => (
                    <span key={idx} className="px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">
                      {op}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Subsidiaries */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {companyStructure.subsidiaries.map((subsidiary, idx) => (
              <Card key={idx} className="hover:shadow-xl transition-all duration-300 border-gray-200">
                <CardContent className="p-8">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-gray-900">
                      {subsidiary.name}
                    </h3>
                    <span className="px-3 py-1 bg-blue-600 text-white rounded-full text-sm font-semibold">
                      {subsidiary.ownership}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {subsidiary.focus}
                  </p>
                  <ul className="space-y-2">
                    {subsidiary.services.map((service, serviceIdx) => (
                      <li key={serviceIdx} className="text-sm text-gray-600 flex items-start">
                        <span className="text-blue-600 mr-2">•</span>
                        {service}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/unternehmensgruppe">
              <Button size="lg" variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50">
                Mehr zur Unternehmensgruppe
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why immoriya Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Warum immoriya – Ihr Partner für Immobilienwerte
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {whyImmoriya.map((item, idx) => {
              const Icon = iconMap[item.icon];
              return (
                <div key={idx} className="text-center">
                  <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Aktuelle Projekte – Immobilienwerte in der Entwicklung
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Vom denkmalgeschützten Altbau bis zum modernen Neubau – unsere Projekte spiegeln die Vielfalt des Osnabrücker Immobilienmarktes wider.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.slice(0, 6).map((project) => (
              <Card key={project.id} className="overflow-hidden group hover:shadow-xl transition-all duration-300">
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-white/95 backdrop-blur-sm text-gray-900 rounded-full text-sm font-semibold">
                      {project.status}
                    </span>
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                    <MapPin className="w-4 h-4" />
                    {project.location}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-blue-600">
                      {project.type}
                    </span>
                    <span className="text-sm text-gray-500">
                      {project.year}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/projekte">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white">
                Alle Projekte ansehen
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Energiya Highlight Section */}
      <section className="py-24 bg-gradient-to-br from-blue-600 to-blue-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Energiya – Expertise für energetische Sanierung
            </h2>
            <p className="text-xl mb-8 leading-relaxed opacity-95">
              Für energetische Modernisierung, hochwertigen Ausbau und nachhaltige Sanierungskonzepte ist Energiya unsere spezialisierte Einheit. Mit eigenem Team und bewährten Partnern realisiert Energiya anspruchsvolle Modernisierungsprojekte – von der KfW-geförderten Dämmung bis zur kompletten Kernsanierung.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-left">
                <h3 className="font-bold text-lg mb-3">Energiya Leistungen:</h3>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    Energetische Sanierung und Dämmung
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    Dachausbau und Innenausbau
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    Heizungsmodernisierung
                  </li>
                </ul>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-left">
                <ul className="space-y-2 mt-8">
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    Fenster- und Fassadenerneuerung
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    KfW-Förderberatung
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    Kernsanierung
                  </li>
                </ul>
              </div>
            </div>

            <a href="https://energiya.immoriya.de" target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                Energiya entdecken
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Osnabrück Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Verwurzelt in Osnabrück – Kompetenz für die Region
              </h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                Seit Jahren entwickeln, sanieren und verwalten wir Immobilien in Osnabrück und der Region. Wir kennen die lokalen Besonderheiten, von den historischen Altbauten in der Innenstadt bis zu den Entwicklungsgebieten am Stadtrand.
              </p>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Unsere Region:
              </h3>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Osnabrück Stadt und Landkreis, Georgsmarienhütte, Bad Iburg, Melle, Bramsche und angrenzende Gemeinden. Überall dort, wo lokale Marktkenntnis und schnelle Erreichbarkeit den Unterschied machen.
              </p>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Marktverständnis, das sich auszahlt:
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Durch unsere Verwurzelung in der Region verstehen wir, welche Immobilien langfristig wertstabil sind, wo Entwicklungspotenzial liegt und wie sich Stadtteile entwickeln werden.
              </p>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1698949042371-65ca368e0a6a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1ODh8MHwxfHNlYXJjaHwzfHxtb2Rlcm4lMjBhcmNoaXRlY3R1cmUlMjBidWlsZGluZyUyMGdlcm1hbnl8ZW58MHx8fHwxNzc1MjQ2OTQ0fDA&ixlib=rb-4.1.0&q=85"
                alt="Osnabrück"
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Ihr Projekt – Unsere Kompetenz
          </h2>
          <p className="text-xl text-gray-600 mb-10 leading-relaxed">
            Lassen Sie uns über Ihr Vorhaben sprechen. Ob Sanierung, Verkauf, Projektentwicklung oder Vermietung – wir finden die passende Lösung.
          </p>
          <Link to="/kontakt">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-6 text-lg">
              Jetzt Kontakt aufnehmen
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
