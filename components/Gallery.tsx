
import React, { useState } from 'react';
import { PROJECTS } from '../constants';

const Gallery: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'interior' | 'exterior'>('all');

  const filteredProjects = PROJECTS.filter(p => filter === 'all' || p.category === filter);

  return (
    <section id="galerie" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-orange-500 tracking-widest uppercase mb-3">Réalisations</h2>
          <p className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">Notre Galerie de Travaux</p>
          <div className="w-20 h-1.5 bg-orange-500 mx-auto rounded-full"></div>
          
          <div className="flex justify-center space-x-4 mt-8">
            <button 
              onClick={() => setFilter('all')}
              className={`px-4 py-1.5 rounded-full text-sm font-bold transition-all ${filter === 'all' ? 'bg-orange-500 text-white' : 'text-gray-500 hover:text-orange-500'}`}
            >
              Tous
            </button>
            <button 
              onClick={() => setFilter('exterior')}
              className={`px-4 py-1.5 rounded-full text-sm font-bold transition-all ${filter === 'exterior' ? 'bg-orange-500 text-white' : 'text-gray-500 hover:text-orange-500'}`}
            >
              Extérieur
            </button>
            <button 
              onClick={() => setFilter('interior')}
              className={`px-4 py-1.5 rounded-full text-sm font-bold transition-all ${filter === 'interior' ? 'bg-orange-500 text-white' : 'text-gray-500 hover:text-orange-500'}`}
            >
              Intérieur
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div key={project.id} className="group relative overflow-hidden rounded-2xl aspect-[4/3]">
              <img 
                src={project.imageUrl} 
                alt={project.title}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-8">
                <span className="text-orange-500 font-bold text-sm uppercase mb-2 tracking-widest">
                  {project.category === 'exterior' ? 'Aménagement Extérieur' : 'Rénovation Intérieure'}
                </span>
                <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-gray-300 text-sm line-clamp-2">{project.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-600 mb-6 italic">Plus de photos et d'avis sont disponibles sur notre page Facebook officielle.</p>
          <a 
            href="https://www.facebook.com/profile.php?id=61565555627683" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center text-orange-500 font-bold hover:underline"
          >
            Suivre notre actualité sur Facebook →
          </a>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
