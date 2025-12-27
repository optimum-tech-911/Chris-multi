import React from 'react';
import { Facebook } from 'lucide-react';
import { Link } from 'react-router-dom';
import { COMPANY_INFO } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-950 text-white pt-20 pb-10 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex flex-col">
              <span className="text-2xl font-bold leading-tight">MULTI TRAVAUX</span>
              <span className="text-sm font-semibold text-orange-500 uppercase tracking-widest">BY CHRIS</span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Votre artisan de proximité à Vendargues pour tous vos projets de rénovation intérieure et aménagements extérieurs.
            </p>
            <div className="flex space-x-4">
              <a href={COMPANY_INFO.facebook} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-500 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6">Nos Prestations</h4>
            <ul className="space-y-4 text-gray-400">
              <li><Link to="/services" className="hover:text-orange-500 transition-colors">Pavage & Dallage</Link></li>
              <li><Link to="/services" className="hover:text-orange-500 transition-colors">Maçonnerie Extérieure</Link></li>
              <li><Link to="/services" className="hover:text-orange-500 transition-colors">Entretien Jardin</Link></li>
              <li><Link to="/services" className="hover:text-orange-500 transition-colors">Parquet & Peinture</Link></li>
              <li><Link to="/services" className="hover:text-orange-500 transition-colors">Placards & Cloisons</Link></li>
            </ul>
          </div>

          {/* Useful Links */}
          <div>
            <h4 className="text-lg font-bold mb-6">Navigation</h4>
            <ul className="space-y-4 text-gray-400">
              <li><Link to="/" className="hover:text-orange-500 transition-colors">Accueil</Link></li>
              <li><Link to="/gallery" className="hover:text-orange-500 transition-colors">Nos Réalisations</Link></li>
              <li><Link to="/about" className="hover:text-orange-500 transition-colors">À Propos</Link></li>
              <li><Link to="/contact" className="hover:text-orange-500 transition-colors">Contact</Link></li>
              <li><Link to="/about" className="hover:text-orange-500 transition-colors">Mentions Légales</Link></li>
            </ul>
          </div>

          {/* Legal / Company Info */}
          <div>
            <h4 className="text-lg font-bold mb-6">Informations Légales</h4>
            <div className="space-y-4 text-gray-400 text-sm">
              <p><span className="font-bold text-white uppercase block mb-1">Société</span> {COMPANY_INFO.name}</p>
              <p><span className="font-bold text-white uppercase block mb-1">Gérant</span> {COMPANY_INFO.owner}</p>
              <p><span className="font-bold text-white uppercase block mb-1">SIREN</span> {COMPANY_INFO.siren}</p>
              <p><span className="font-bold text-white uppercase block mb-1">Siège</span> {COMPANY_INFO.address}</p>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-900 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} {COMPANY_INFO.name}. Tous droits réservés.
          </p>
          <p className="text-gray-500 text-sm">
            Fait avec passion à Vendargues.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
