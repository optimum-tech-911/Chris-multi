import React from 'react';
import Contact from '../components/Contact';
import FAQ from '../components/FAQ';
import { motion } from 'framer-motion';

const ContactPage: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.5 }}
      className="pt-20"
    >
      <Contact />
      <FAQ />
    </motion.div>
  );
};

export default ContactPage;
