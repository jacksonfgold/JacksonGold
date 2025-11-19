import React from 'react';
import { motion } from 'framer-motion';
import PageWrapper from '../components/PageWrapper';
import { allSiteImages } from '../data/galleryImages';
import './EPK.css';

const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { 
        opacity: 1, 
        y: 0,
        transition: { duration: 0.8, ease: "easeOut" }
    }
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2
        }
    }
};

const EPK = () => {
  return (
    <PageWrapper className="epk-page">
      <div className="epk-container">
        
        <header className="epk-header">
            <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2 }}
            >
                <h1 className="epk-main-title">Jackson Gold</h1>
                <h2 className="epk-subtitle">Electronic Press Kit</h2>
            </motion.div>
            <motion.div 
                className="epk-header-actions"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 1 }}
            >
                 {/* Placeholder for future PDF download */}
                <button className="download-btn" onClick={() => window.print()}>Download EPK</button>
            </motion.div>
        </header>

        <motion.section 
            className="epk-section bio-section"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
        >
            <div className="epk-image-wrapper portrait">
                <img src={allSiteImages[0]} alt="Jackson Gold Portrait"/>
            </div>
            <div className="epk-text-wrapper">
                <h3 className="section-label">Biography</h3>
                <p className="lead-paragraph">Jackson Gold is a singer-songwriter raised in Laurel Canyon and shaped by the Berkeley rock scene.</p>
                <p>He grew up around musicians and picked up a guitar early, but it was years later — playing Berkeley house shows, co-op basements, and small clubs — that he locked into the style he’s known for: grounded songwriting with a rock edge.</p>
                <p>His music blends folk-rock warmth with indie energy, driven by finger-picked acoustic foundations, electric textures, and lyrics rooted in the real details of early adulthood. Gold writes about long walks home after shows, missed timing, winter breaks that last too long, hotel rooms that feel like holding patterns, and the in-between moments where everything shifts.</p>
            </div>
        </motion.section>

        <motion.section 
            className="epk-section press-section"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
        >
            <div className="press-quote-container">
                <blockquote>“Captivated the audience with their multilayered sound.”</blockquote>
                <cite>— The Daily Californian</cite>
                <a 
                    href="https://www.dailycal.org/arts/music/concerts/beached-and-confused-public-school-records-showcases-berkeley-s-rising-stars/article_261e8d1c-52b1-41d4-8565-d46962a3dbf7.html" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="read-more-link"
                >
                    Read Full Article
                </a>
            </div>
            <div className="epk-image-wrapper landscape">
                <img src={allSiteImages[1]} alt="Jackson Gold performing live"/>
            </div>
        </motion.section>
        
        <motion.section 
            className="epk-full-width-section music-section"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
        >
            <motion.h3 variants={fadeInUp} className="section-title">Featured Tracks</motion.h3>
            <div className="tracks-grid">
                <motion.div className="track-card" variants={fadeInUp}>
                    <span className="track-number">01</span>
                    <div className="track-info">
                        <h4>Too Late Now</h4>
                        <p>Indie rock urgency, sharp writing, and vivid imagery.</p>
                    </div>
                </motion.div>
                <motion.div className="track-card" variants={fadeInUp}>
                    <span className="track-number">02</span>
                    <div className="track-info">
                        <h4>Fever Dream</h4>
                        <p>Reflective and textured, centered on memory and emotional timing.</p>
                    </div>
                </motion.div>
                <motion.div className="track-card" variants={fadeInUp}>
                    <span className="track-number">03</span>
                    <div className="track-info">
                        <h4>Winter Thoughts</h4>
                        <p>Intimate and heartfelt acoustic ballad.</p>
                    </div>
                </motion.div>
            </div>
        </motion.section>

        <motion.section 
            className="epk-section live-section"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
        >
             <div className="epk-image-wrapper portrait-tall">
                <img src={allSiteImages[2]} alt="Jackson Gold playing guitar"/>
            </div>
            <div className="epk-text-wrapper">
                <h3 className="section-label">Live Performance</h3>
                <div className="performance-type">
                    <h4>Solo Acoustic</h4>
                    <p>Folk-rock leaning, intimate, narrative-driven. Ideal for listening rooms, house shows, songwriter nights.</p>
                </div>
                <div className="performance-type">
                    <h4>Full Band</h4>
                    <p>Energetic indie rock with dynamic arrangements (3–5 piece). Suited for clubs, college shows, festivals, ticketed events.</p>
                </div>
            </div>
        </motion.section>

        <motion.section 
            className="epk-full-width-section influences-section"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={fadeInUp}
        >
            <h3 className="section-title">Sounds Like</h3>
             <div className="influences-grid">
                <div className="influence-column">
                    <h4>Contemporary</h4>
                    <div className="tags">
                        <span>Mt. Joy</span>
                        <span>Del Water Gap</span>
                        <span>Sam Fender</span>
                        <span>Noah Kahan</span>
                        <span>Caamp</span>
                        <span>Peach Pit</span>
                    </div>
                </div>
                <div className="influence-column">
                    <h4>Classic</h4>
                    <div className="tags">
                        <span>Jackson Browne</span>
                        <span>Neil Young</span>
                        <span>Joni Mitchell</span>
                        <span>David Byrne</span>
                        <span>Fleetwood Mac</span>
                    </div>
                </div>
            </div>
        </motion.section>

        <motion.footer 
            className="epk-footer"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
        >
            <div className="contact-card">
                <h3>Contact</h3>
                <a href="mailto:jacksonfgold@gmail.com" className="email-link">jacksonfgold@gmail.com</a>
                <p className="location">Los Angeles / Berkeley</p>
            </div>
        </motion.footer>

      </div>
    </PageWrapper>
  );
};

export default EPK;
