import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import About from './pages/About';
import Music from './pages/Music';
import Tour from './pages/Tour';
import EPK from './pages/EPK';
import './App.css';

function App() {
  const location = useLocation();

  return (
    <div className="app">
      <Header />
      <ScrollToTop />
      <main>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/music" element={<Music />} />
            <Route path="/tour" element={<Tour />} />
            <Route path="/epk" element={<EPK />} />
          </Routes>
        </AnimatePresence>
      </main>
      {location.pathname !== '/' && <Footer />}
    </div>
  )
}

export default App
