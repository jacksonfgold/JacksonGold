import React from 'react';
import { motion } from 'framer-motion';
import PageWrapper from '../components/PageWrapper';
import { allSiteImages } from '../data/galleryImages';
import './About.css';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" }
  }
};

const imageReveal = {
    hidden: { opacity: 0, scale: 0.95, x: -20 },
    visible: {
        opacity: 1,
        scale: 1,
        x: 0,
        transition: { duration: 1, ease: "easeOut" }
    }
}

const About = () => {
  return (
    <PageWrapper className="about-page">
      <div className="about-container">
        
        <motion.div 
            className="about-header"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
        >
            <h1 className="about-title">About Jackson</h1>
        </motion.div>

        <div className="about-content-grid">
            <motion.div 
                className="about-image-column"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={imageReveal}
            >
                <div className="image-frame">
                    <img src={allSiteImages[0]} alt="Jackson Gold portrait" />
                    <div className="frame-accent"></div>
                </div>
            </motion.div>

            <motion.div 
                className="about-text-column"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
            >
                <div className="bio-text">
                    <p className="lead">Jackson Gold is a singer-songwriter raised in Laurel Canyon and shaped by the Berkeley rock scene.</p>
                    
                    <p>He grew up around musicians and picked up a guitar early, but it was years later — playing Berkeley house shows, co-op basements, and small clubs — that he locked into the style he’s known for: grounded songwriting with a rock edge.</p>
                    
                    <p>His music blends folk-rock warmth with indie energy, driven by finger-picked acoustic foundations, electric textures, and lyrics rooted in the real details of early adulthood. Gold writes about long walks home after shows, missed timing, winter breaks that last too long, hotel rooms that feel like holding patterns, and the in-between moments where everything shifts.</p>
                    
                    <p>He performs both solo acoustic and with a full band, adapting his sets to anything from intimate listening rooms to loud club stages. Jackson is currently recording his debut album.</p>
                </div>
                
                <motion.div 
                    className="signature-block"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 1 }}
                >
                    <span>Jackson Gold</span>
                </motion.div>
            </motion.div>
        </div>

      </div>
    </PageWrapper>
  );
};

export default About;
