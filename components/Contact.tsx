
import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, Facebook } from 'lucide-react';
import { COMPANY_INFO } from '../constants';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'renovation',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Merci pour votre message ! Christopher vous recontactera très prochainement.");
    setFormData({ name: '', email: '', phone: '', service: 'renovation', message: '' });
  };

  return (
    <section id="contact" className="py-24 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <h2 className="text-sm font-bold text-orange-500 tracking-widest uppercase mb-3">Contact</h2>
            <p className="text-3xl md:text-5xl font-bold mb-8">Parlons de <br/>votre Projet</p>
            <p className="text-gray-400 text-lg mb-12">
              Une question ? Un projet de rénovation ? N'hésitez pas à nous contacter 
              pour obtenir un devis gratuit et personnalisé sous 48h.
            </p>

            <div className="space-y-8">
              <div className="flex items-start space-x-5">
                <div className="w-12 h-12 bg-orange-500/20 rounded-xl flex items-center justify-center text-orange-500 border border-orange-500/30">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-gray-400 uppercase font-bold tracking-widest mb-1">Téléphone</p>
                  <a href={`tel:${COMPANY_INFO.phone.replace(/\s/g, '')}`} className="text-xl font-bold hover:text-orange-500 transition-colors">
                    {COMPANY_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-5">
                <div className="w-12 h-12 bg-orange-500/20 rounded-xl flex items-center justify-center text-orange-500 border border-orange-500/30">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-gray-400 uppercase font-bold tracking-widest mb-1">Email</p>
                  <a href={`mailto:${COMPANY_INFO.email}`} className="text-xl font-bold hover:text-orange-500 transition-colors">
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-5">
                <div className="w-12 h-12 bg-orange-500/20 rounded-xl flex items-center justify-center text-orange-500 border border-orange-500/30">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-gray-400 uppercase font-bold tracking-widest mb-1">Adresse</p>
                  <p className="text-xl font-bold">{COMPANY_INFO.address}</p>
                </div>
              </div>

              <div className="flex items-start space-x-5">
                <div className="w-12 h-12 bg-orange-500/20 rounded-xl flex items-center justify-center text-orange-500 border border-orange-500/30">
                  <Facebook className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-gray-400 uppercase font-bold tracking-widest mb-1">Réseaux Sociaux</p>
                  <a 
                    href={COMPANY_INFO.facebook} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-xl font-bold hover:text-orange-500 transition-colors"
                  >
                    Multi Travaux by Chris
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Formulaire de Devis</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Nom Complet</label>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all"
                    placeholder="Jean Dupont"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Email</label>
                  <input 
                    type="email" 
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all"
                    placeholder="jean@example.com"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Téléphone</label>
                  <input 
                    type="tel" 
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all"
                    placeholder="06 00 00 00 00"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Type de Travaux</label>
                  <select 
                    value={formData.service}
                    onChange={(e) => setFormData({...formData, service: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all"
                  >
                    <option value="exterior">Aménagement Extérieur</option>
                    <option value="interior">Aménagement Intérieur</option>
                    <option value="paving">Pavage / Dallage</option>
                    <option value="garden">Espaces Verts</option>
                    <option value="other">Autre demande</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Message</label>
                <textarea 
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all resize-none"
                  placeholder="Décrivez brièvement votre projet..."
                ></textarea>
              </div>
              <button 
                type="submit"
                className="w-full bg-orange-500 text-white font-bold py-4 rounded-xl hover:bg-orange-600 transition-all shadow-lg flex items-center justify-center group"
              >
                Envoyer ma Demande
                <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
