import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import PageWrapper from '../components/PageWrapper';
import BackgroundGallery from '../components/BackgroundGallery';
import './Page.css';

const letterVariants = {
    hidden: { y: 100, opacity: 0, rotate: 10 },
    visible: { 
        y: 0, 
        opacity: 1, 
        rotate: 0,
        transition: { 
            type: "spring", 
            damping: 12, 
            stiffness: 100 
        }
    }
};

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
        opacity: 1,
        transition: { 
            staggerChildren: 0.05, 
            delayChildren: 0.5 
        }
    }
};

const subtitleVariants = {
    hidden: { opacity: 0, y: 20, letterSpacing: "0.2em" },
    visible: { 
        opacity: 1, 
        y: 0, 
        letterSpacing: "0.25em",
        transition: { 
            duration: 1.5, 
            ease: "easeOut", 
            delay: 1.5 
        }
    }
};

const Home = () => {
  useEffect(() => {
    // Prevent scrolling when the Home component is mounted
    document.body.style.overflow = 'hidden';
    // Re-enable scrolling when the component unmounts
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  const titleLine1 = "Jackson".split("");
  const titleLine2 = "Gold".split("");

  return (
    <>
      <BackgroundGallery />
      <PageWrapper className="home">
        <div className="hero-container">
          <h1 className="hero-title">
              <motion.span 
                className="title-line"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                style={{ display: "flex", overflow: "hidden" }} // overflow hidden for slide up effect
              >
                  {titleLine1.map((char, index) => (
                      <motion.span key={index} variants={letterVariants}>
                          {char}
                      </motion.span>
                  ))}
              </motion.span>
              <motion.span 
                className="title-line"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                style={{ display: "flex", overflow: "hidden" }}
              >
                  {titleLine2.map((char, index) => (
                      <motion.span key={index} variants={letterVariants}>
                          {char}
                      </motion.span>
                  ))}
              </motion.span>
          </h1>
          <motion.p 
            className="hero-subtitle"
            variants={subtitleVariants}
            initial="hidden"
            animate="visible"
          >
            Musician / Songwriter / Performer
          </motion.p>
        </div>
      </PageWrapper>
    </>
  );
};

export default Home;
