import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Differentials from './components/Differentials';
import Gallery from './components/Gallery';
import HowItWorks from './components/HowItWorks';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingCTA from './components/FloatingCTA';
import Header from './components/Header';

function App() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    document.body.style.overflow = showSplash ? 'hidden' : '';
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, [showSplash]);

  return (
    <>
      <AnimatePresence>
        {showSplash && (
          <motion.div
            key="splash"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            style={{
              position: 'fixed',
              top: 0, left: 0, right: 0, bottom: 0,
              backgroundColor: '#111', // Escuro luxuoso para contraste do logo
              zIndex: 99999,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center'
            }}
          >
            <motion.img 
              initial={{ scale: 0.9, opacity: 0, filter: 'blur(10px)' }}
              animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              src="https://draziandramontenegro.com.br/wp-content/uploads/2022/09/Logo-Dourada-Transparente-1.png" 
              alt="Dra Ziandra Logo"
              style={{ width: '250px', maxWidth: '80%' }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="app-container" style={{ visibility: showSplash ? 'hidden' : 'visible' }}>
        <Header />
        <main>
          <Hero />
          <About />
          <Services />
          <Differentials />
          <Gallery />
          <Testimonials />
          <HowItWorks />
          <Contact />
        </main>
        <Footer />
        <FloatingCTA />
      </div>
    </>
  );
}

export default App;
