import React from 'react';
import Gallery from '../components/Gallery';
import { motion } from 'framer-motion';

const GalleryPage: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.5 }}
      className="pt-20"
    >
      <Gallery />
    </motion.div>
  );
};

export default GalleryPage;
