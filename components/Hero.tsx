
import React from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { COMPANY_INFO } from '../constants';

const Hero: React.FC = () => {
  return (
    <div className="relative h-screen flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: 'url(https://multitravaux.ca/wp-content/uploads/2023/04/multi-travaux.jpg)' }}
      >
        <div className="absolute inset-0 bg-gray-900/70"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="max-w-3xl">
          <span className="inline-block px-4 py-1.5 rounded-full bg-orange-500/20 text-orange-400 font-semibold text-sm mb-6 border border-orange-500/30">
            Expert Rénovation à Vendargues
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Sublimez vos Espaces <span className="text-orange-500">Intérieurs & Extérieurs</span>
          </h1>
          <p className="text-xl text-gray-300 mb-10 leading-relaxed max-w-2xl">
            Multi Travaux By Chris : Votre partenaire de confiance pour le pavage, la maçonnerie, 
            la rénovation intérieure et l'entretien de vos jardins. Qualité professionnelle garantie.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Link 
              to="/contact" 
              className="inline-flex items-center justify-center bg-orange-500 text-white px-8 py-4 rounded-xl font-bold hover:bg-orange-600 transition-all text-lg group"
            >
              Demander un Devis
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a 
              href={`tel:${COMPANY_INFO.phone.replace(/\s/g, '')}`}
              className="inline-flex items-center justify-center bg-white/10 backdrop-blur text-white border border-white/20 px-8 py-4 rounded-xl font-bold hover:bg-white/20 transition-all text-lg"
            >
              <Phone className="mr-2 w-5 h-5" />
              Appeler {COMPANY_INFO.phone}
            </a>
          </div>

          <div className="mt-12 flex items-center space-x-6 text-gray-400">
            <div className="flex flex-col">
              <span className="text-white font-bold text-2xl">10+</span>
              <span className="text-sm">Années d'Expertise</span>
            </div>
            <div className="w-px h-10 bg-gray-700"></div>
            <div className="flex flex-col">
              <span className="text-white font-bold text-2xl">100%</span>
              <span className="text-sm">Clients Satisfaits</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-orange-500 rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
