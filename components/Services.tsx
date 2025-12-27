
import React, { useState } from 'react';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'exterior' | 'interior'>('all');

  const filteredServices = SERVICES.filter(s => 
    activeTab === 'all' || s.category === activeTab
  );

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-orange-500 tracking-widest uppercase mb-3">Nos Services</h2>
          <p className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">Expertise Complète</p>
          <div className="w-20 h-1.5 bg-orange-500 mx-auto rounded-full mb-8"></div>
          
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            {['all', 'exterior', 'interior'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`px-6 py-2 rounded-full font-bold transition-all ${
                  activeTab === tab 
                  ? 'bg-gray-900 text-white shadow-lg' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {tab === 'all' ? 'Tous' : tab === 'exterior' ? 'Extérieurs' : 'Intérieurs'}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => (
            <div 
              key={service.id} 
              className="group p-8 bg-gray-50 rounded-2xl border border-gray-100 hover:bg-white hover:border-orange-500/30 hover:shadow-2xl hover:shadow-orange-500/10 transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="w-16 h-16 bg-orange-500 rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
              <div className="mt-6 flex items-center text-orange-500 font-bold text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                EN SAVOIR PLUS <span className="ml-2">→</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
