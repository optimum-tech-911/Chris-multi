
import React from 'react';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-sm font-bold text-orange-500 tracking-widest uppercase mb-3">Témoignages</h2>
        <p className="text-3xl md:text-5xl font-bold text-gray-900 mb-16">Ils nous font Confiance</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial) => (
            <div key={testimonial.id} className="relative p-8 bg-gray-50 rounded-3xl border border-gray-100 flex flex-col items-center">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center text-white shadow-lg">
                <Quote className="w-6 h-6" />
              </div>
              
              <div className="flex mb-4 mt-4">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-5 h-5 ${i < testimonial.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                  />
                ))}
              </div>
              
              <p className="text-gray-600 italic mb-6 leading-relaxed">"{testimonial.text}"</p>
              
              <div className="mt-auto pt-6 border-t border-gray-200 w-full">
                <p className="font-bold text-gray-900">{testimonial.name}</p>
                <p className="text-sm text-gray-500 uppercase tracking-widest">{testimonial.date}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <a 
            href="https://www.facebook.com/profile.php?id=61565555627683" 
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-full transition-all"
          >
            Voir plus d'avis sur Facebook
          </a>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
