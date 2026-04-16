import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        zIndex: 1000,
        backgroundColor: scrolled ? 'var(--bg-glass)' : 'transparent',
        backdropFilter: scrolled ? 'blur(10px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(0,0,0,0.05)' : 'none',
        transition: 'all 0.4s ease',
        padding: scrolled ? '10px 0' : '20px 0'
      }}
    >
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <a href="#home">
          <img 
            src="https://draziandramontenegro.com.br/wp-content/uploads/2022/09/Logo-Dourada-Transparente-1.png" 
            alt="Dra. Ziandra Montenegro" 
            style={{ height: scrolled ? '40px' : '50px', transition: 'height 0.4s' }}
          />
        </a>
        <a href="https://wa.me/5521999999999" target="_blank" rel="noreferrer" className="btn btn-primary" style={{ padding: '10px 24px', fontSize: '0.85rem' }}>
          Agendar Avaliação
        </a>
      </div>
    </motion.header>
  );
};

export default Header;
