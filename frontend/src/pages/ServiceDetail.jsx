import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Check } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { services, faqs } from '../data/mockData';

const ServiceDetail = () => {
  const { slug } = useParams();
  const service = services.find(s => s.slug === slug);

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Service nicht gefunden</h1>
          <Link to="/">
            <Button>Zurück zur Startseite</Button>
          </Link>
        </div>
      </div>
    );
  }

  const serviceFaqs = faqs[service.id] || [];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center">
        <div className="absolute inset-0">
          <img 
            src={service.image} 
            alt={service.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 to-gray-900/60"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/" className="inline-flex items-center text-white/80 hover:text-white mb-6 transition-colors">
            <ArrowLeft className="w-5 h-5 mr-2" />
            Zurück zur Übersicht
          </Link>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            {service.title} Osnabrück
          </h1>
          <p className="text-2xl text-white/90 max-w-3xl">
            {service.shortDescription}
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <div className="prose prose-lg max-w-none">
                <p className="text-xl text-gray-700 leading-relaxed mb-8">
                  {service.longDescription}
                </p>

                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  Unsere Leistungen im Detail
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start space-x-3">
                      <div className="flex-shrink-0">
                        <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                          <Check className="w-4 h-4 text-white" />
                        </div>
                      </div>
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* FAQs */}
                {serviceFaqs.length > 0 && (
                  <div className="mt-16">
                    <h2 className="text-3xl font-bold text-gray-900 mb-8">
                      Häufig gestellte Fragen
                    </h2>
                    <Accordion type="single" collapsible className="w-full">
                      {serviceFaqs.map((faq, idx) => (
                        <AccordionItem key={idx} value={`item-${idx}`}>
                          <AccordionTrigger className="text-left text-lg font-semibold">
                            {faq.question}
                          </AccordionTrigger>
                          <AccordionContent className="text-gray-600 leading-relaxed">
                            {faq.answer}
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </div>
                )}
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <Card className="sticky top-24 border-gray-200">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">
                    Ihr Projekt starten
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    Lassen Sie uns über Ihr {service.title}-Vorhaben sprechen. Wir beraten Sie gerne und erstellen ein individuelles Angebot.
                  </p>
                  <Link to="/kontakt" className="block">
                    <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white mb-4">
                      Jetzt anfragen
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  </Link>
                  
                  <div className="border-t border-gray-200 mt-6 pt-6">
                    <h4 className="font-semibold text-gray-900 mb-4">
                      Weitere Leistungen
                    </h4>
                    <div className="space-y-3">
                      {services.filter(s => s.id !== service.id).slice(0, 4).map((s) => (
                        <Link 
                          key={s.id}
                          to={`/${s.slug}`}
                          className="block text-blue-600 hover:text-blue-700 transition-colors"
                        >
                          {s.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-blue-600 to-blue-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Bereit für Ihr {service.title}-Projekt?
          </h2>
          <p className="text-xl mb-8 opacity-95">
            Kontaktieren Sie uns für ein unverbindliches Beratungsgespräch.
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

export default ServiceDetail;
