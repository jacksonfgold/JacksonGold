import React from 'react';
import { motion } from 'framer-motion';
import '../pages/Page.css';

const pageVariants = {
  initial: {
    opacity: 0,
    y: 20,
    scale: 0.98,
    filter: "blur(10px)", // Subtle blur on entry
  },
  in: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1], // Custom bezier for "premium" feel
      staggerChildren: 0.1
    }
  },
  out: {
    opacity: 0,
    y: -20,
    scale: 1.02, // Slight zoom out on exit
    filter: "blur(10px)",
    transition: {
      duration: 0.4,
      ease: "easeInOut"
    }
  },
};

const PageWrapper = ({ children, className }) => {
    return (
        <motion.div
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            className={`page-container ${className || ''}`}
        >
            {children}
        </motion.div>
    )
}

export default PageWrapper;
