import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import { companyInfo } from '../data/mockData';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="space-y-4">
            <img 
              src="https://customer-assets.emergentagent.com/job_gruppe-osnabrueck/artifacts/bjvkd39u_69a21436-daff-4718-9fb3-cf55e72e960d.jpeg" 
              alt="immoriya" 
              className="h-10 w-auto mb-4 brightness-0 invert"
            />
            <p className="text-sm leading-relaxed">
              Immobilienwerte entwickeln, sanieren und verwalten – mit unternehmerischem Weitblick und lokaler Verwurzelung in Osnabrück.
            </p>
          </div>

          {/* Leistungen */}
          <div>
            <h3 className="text-white font-semibold mb-4">Leistungen</h3>
            <ul className="space-y-2.5">
              <li>
                <Link to="/projektentwicklung-osnabrueck" className="text-sm hover:text-blue-400 transition-colors">
                  Projektentwicklung
                </Link>
              </li>
              <li>
                <Link to="/neubau-osnabrueck" className="text-sm hover:text-blue-400 transition-colors">
                  Neubau
                </Link>
              </li>
              <li>
                <Link to="/sanierung-osnabrueck" className="text-sm hover:text-blue-400 transition-colors">
                  Sanierung
                </Link>
              </li>
              <li>
                <Link to="/energetische-sanierung-osnabrueck" className="text-sm hover:text-blue-400 transition-colors">
                  Energetische Sanierung
                </Link>
              </li>
              <li>
                <Link to="/immobilienhandel-osnabrueck" className="text-sm hover:text-blue-400 transition-colors">
                  Immobilienhandel
                </Link>
              </li>
              <li>
                <Link to="/immobilienverwaltung-osnabrueck" className="text-sm hover:text-blue-400 transition-colors">
                  Immobilienverwaltung
                </Link>
              </li>
            </ul>
          </div>

          {/* Unternehmen */}
          <div>
            <h3 className="text-white font-semibold mb-4">Unternehmen</h3>
            <ul className="space-y-2.5">
              <li>
                <Link to="/unternehmensgruppe" className="text-sm hover:text-blue-400 transition-colors">
                  Unternehmensgruppe
                </Link>
              </li>
              <li>
                <Link to="/ueber-uns" className="text-sm hover:text-blue-400 transition-colors">
                  Über uns
                </Link>
              </li>
              <li>
                <Link to="/projekte" className="text-sm hover:text-blue-400 transition-colors">
                  Projekte
                </Link>
              </li>
              <li>
                <Link to="/kontakt" className="text-sm hover:text-blue-400 transition-colors">
                  Kontakt
                </Link>
              </li>
            </ul>
          </div>

          {/* Kontakt */}
          <div>
            <h3 className="text-white font-semibold mb-4">Kontakt</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <span className="text-sm">
                  {companyInfo.address.street}<br />
                  {companyInfo.address.city}
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-blue-400 flex-shrink-0" />
                <a href={`tel:${companyInfo.phone}`} className="text-sm hover:text-blue-400 transition-colors">
                  {companyInfo.phone}
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-blue-400 flex-shrink-0" />
                <a href={`mailto:${companyInfo.email}`} className="text-sm hover:text-blue-400 transition-colors">
                  {companyInfo.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-gray-400">
              © {new Date().getFullYear()} {companyInfo.name}. Alle Rechte vorbehalten.
            </p>
            <div className="flex space-x-6">
              <Link to="/impressum" className="text-sm text-gray-400 hover:text-blue-400 transition-colors">
                Impressum
              </Link>
              <Link to="/datenschutz" className="text-sm text-gray-400 hover:text-blue-400 transition-colors">
                Datenschutz
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
