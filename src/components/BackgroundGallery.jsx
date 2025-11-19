import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { slideshowImages } from '../data/galleryImages';
import './BackgroundGallery.css';

const BackgroundGallery = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % slideshowImages.length);
    }, 7000); // Change image every 7 seconds

    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div 
      className="background-gallery"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }} // Slow fade out
    >
      <AnimatePresence mode="popLayout">
        <motion.div
            key={index}
            className="gallery-image-wrapper"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
        >
            <motion.img
              src={slideshowImages[index]}
              className="gallery-image"
              initial={{ scale: 1.05 }}
              animate={{ scale: 1.15 }}
              transition={{ duration: 10, ease: "linear" }} // Slower, smoother zoom
            />
        </motion.div>
      </AnimatePresence>
      <div className="overlay"></div>
    </motion.div>
  );
};

export default BackgroundGallery;
