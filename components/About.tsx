
import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { COMPANY_INFO } from '../constants';

const About: React.FC = () => {
  const values = [
    "Qualité et Finitions Soignées",
    "Respect des Délais",
    "Conseils Personnalisés",
    "Transparence Tarifaire",
    "Engagement Éco-responsable",
    "Service de Proximité"
  ];

  return (
    <section id="a-propos" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="w-full lg:w-1/2 relative">
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://picsum.photos/seed/chris_team/800/1000" 
                alt="Christopher Bonichot - Multi Travaux By Chris"
                className="w-full h-auto"
              />
            </div>
            {/* Experience Badge */}
            <div className="absolute -bottom-10 -right-10 z-20 bg-orange-500 text-white p-10 rounded-3xl shadow-xl hidden md:block">
              <p className="text-4xl font-bold mb-1">Qualité</p>
              <p className="text-lg font-semibold uppercase tracking-widest">Certifiée</p>
            </div>
            {/* Decorative element */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-gray-100 rounded-full -z-10"></div>
          </div>
          
          <div className="w-full lg:w-1/2">
            <h2 className="text-sm font-bold text-orange-500 tracking-widest uppercase mb-3">À Propos de Nous</h2>
            <h3 className="text-3xl md:text-5xl font-bold text-gray-900 mb-8">Christopher Bonichot <br/><span className="text-gray-400">& Multi Travaux By Chris</span></h3>
            
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Basée à Vendargues, la <strong>SARL Multi Travaux By Chris</strong> est née d'une passion pour le bâtiment 
              et le travail bien fait. Christopher Bonichot met son expertise au service des particuliers 
              et des professionnels pour transformer leurs habitats.
            </p>
            
            <p className="text-lg text-gray-600 mb-10 leading-relaxed">
              Que ce soit pour une rénovation complète de votre salon avec du parquet et des peintures neuves, 
              ou pour l'aménagement de vos extérieurs avec un pavage sur mesure, nous apportons le même 
              souci du détail et de la durabilité à chaque projet.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
              {values.map((value, idx) => (
                <div key={idx} className="flex items-center space-x-3 text-gray-800 font-semibold">
                  <CheckCircle2 className="text-orange-500 w-5 h-5 flex-shrink-0" />
                  <span>{value}</span>
                </div>
              ))}
            </div>

            <div className="p-6 bg-gray-50 rounded-2xl border-l-4 border-orange-500">
              <p className="italic text-gray-700 font-medium">
                "Ma priorité est de livrer un chantier dont je peux être fier, et dont le client pourra 
                profiter sereinement pendant des années."
              </p>
              <p className="mt-4 font-bold text-gray-900">— {COMPANY_INFO.owner}, Gérant</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
