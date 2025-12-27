
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  category: 'interior' | 'exterior';
}

export interface Project {
  id: string;
  title: string;
  category: 'interior' | 'exterior';
  imageUrl: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  text: string;
  date: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}
