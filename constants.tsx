
import React from 'react';
import { 
  Hammer, 
  Trees, 
  Paintbrush, 
  Maximize, 
  LayoutGrid, 
  Fence, 
  Shovel, 
  Construction,
  SquareDashedBottomCode,
  BoxSelect
} from 'lucide-react';
import { Service, Project, Testimonial, FAQItem } from './types';

export const COMPANY_INFO = {
  name: "SARL Multi Travaux By Chris",
  owner: "Christopher Bonichot",
  siren: "931 707 699 00027",
  address: "720 Avenue de Montpellier, 34740 Vendargues, France",
  phone: "06 66 01 67 15",
  email: "mtbchris57@gmail.com",
  facebook: "https://www.facebook.com/profile.php?id=61565555627683",
};

export const SERVICES: Service[] = [
  {
    id: 'paving',
    category: 'exterior',
    title: 'Pavages',
    description: 'Pose professionnelle de pavés pour vos allées et terrasses.',
    icon: <Construction className="w-8 h-8" />
  },
  {
    id: 'borders',
    category: 'exterior',
    title: 'Bordures & Palissades',
    description: 'Délimitation élégante de vos espaces extérieurs.',
    icon: <Fence className="w-8 h-8" />
  },
  {
    id: 'flooring-stone',
    category: 'exterior',
    title: 'Dallage',
    description: 'Pose de pierres et dalles pour un sol extérieur durable.',
    icon: <LayoutGrid className="w-8 h-8" />
  },
  {
    id: 'landscape',
    category: 'exterior',
    title: 'Espaces Verts',
    description: 'Création et entretien de vos jardins et espaces verts.',
    icon: <Trees className="w-8 h-8" />
  },
  {
    id: 'hedges',
    category: 'exterior',
    title: 'Taille de Haies',
    description: 'Entretien régulier pour des haies parfaites toute l\'année.',
    icon: <Shovel className="w-8 h-8" />
  },
  {
    id: 'masonry',
    category: 'exterior',
    title: 'Petite Maçonnerie',
    description: 'Murets, piliers et autres petits travaux de maçonnerie.',
    icon: <Hammer className="w-8 h-8" />
  },
  {
    id: 'parquet',
    category: 'interior',
    title: 'Pose de Parquet',
    description: 'Installation de parquets flottants ou massifs.',
    icon: <SquareDashedBottomCode className="w-8 h-8" />
  },
  {
    id: 'closets',
    category: 'interior',
    title: 'Pose de Placards',
    description: 'Optimisation de vos espaces de rangement.',
    icon: <BoxSelect className="w-8 h-8" />
  },
  {
    id: 'paint',
    category: 'interior',
    title: 'Enduit & Peinture',
    description: 'Finition soignée pour vos murs et plafonds.',
    icon: <Paintbrush className="w-8 h-8" />
  },
  {
    id: 'ba13',
    category: 'interior',
    title: 'Cloisons BA13',
    description: 'Création de nouvelles pièces et isolation.',
    icon: <Maximize className="w-8 h-8" />
  }
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Terrasse en Pavés',
    category: 'exterior',
    imageUrl: 'https://picsum.photos/seed/paving1/800/600',
    description: 'Rénovation complète d\'une terrasse avec pavage traditionnel.'
  },
  {
    id: '2',
    title: 'Rénovation Salon',
    category: 'interior',
    imageUrl: 'https://picsum.photos/seed/interior1/800/600',
    description: 'Peinture et pose de parquet dans un salon moderne.'
  },
  {
    id: '3',
    title: 'Aménagement Jardin',
    category: 'exterior',
    imageUrl: 'https://picsum.photos/seed/garden1/800/600',
    description: 'Création d\'un espace vert avec bordures décoratives.'
  },
  {
    id: '4',
    title: 'Cloisonnement Bureau',
    category: 'interior',
    imageUrl: 'https://picsum.photos/seed/office1/800/600',
    description: 'Installation de cloisons BA13 pour créer un espace de travail.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Jean-Pierre M.',
    rating: 5,
    text: 'Un travail soigné et rapide pour notre pavage. Christopher est très professionnel.',
    date: 'Janvier 2024'
  },
  {
    id: 't2',
    name: 'Sophie L.',
    rating: 5,
    text: 'Rénovation intérieure impeccable. Notre parquet est magnifique. Je recommande !',
    date: 'Mars 2024'
  },
  {
    id: 't3',
    name: 'Marc D.',
    rating: 4,
    text: 'Très satisfait de l\'entretien de notre jardin. Christopher est ponctuel et efficace.',
    date: 'Juin 2024'
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "Comment demander un devis ?",
    answer: "Vous pouvez nous appeler directement au 06 66 01 67 15 ou remplir le formulaire de contact sur notre site. Nous nous déplaçons gratuitement pour évaluer vos travaux."
  },
  {
    question: "Intervenez-vous en dehors de Vendargues ?",
    answer: "Oui, nous intervenons à Vendargues et dans les communes limitrophes de l'Hérault."
  },
  {
    question: "Faites-vous des interventions urgentes ?",
    answer: "Pour les besoins urgents, le mieux est de nous contacter par téléphone. Nous ferons notre maximum pour intervenir rapidement."
  },
  {
    question: "Quelles sont vos spécialités ?",
    answer: "Nous sommes polyvalents tant en intérieur (peinture, parquet, BA13) qu'en extérieur (pavage, dallage, espaces verts)."
  }
];
