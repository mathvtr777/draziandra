import React from 'react';
import { motion } from 'framer-motion';
import heroImg from '../../imagens/foto.jpg';

const Hero = () => {
  return (
    <section id="home" style={{
      position: 'relative',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      backgroundColor: 'var(--bg-primary)',
      overflow: 'hidden'
    }}>
      {/* Background Graphic / Overlay */}
      <div style={{
        position: 'absolute',
        top: 0,
        right: 0,
        width: '50%',
        height: '100%',
        backgroundImage: `url(${heroImg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        opacity: 0.85,
        maskImage: 'linear-gradient(to left, black 50%, transparent 100%)',
        WebkitMaskImage: 'linear-gradient(to left, black 30%, transparent 100%)'
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 2, display: 'flex' }}>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
          style={{ maxWidth: '600px', backgroundColor: 'var(--bg-glass)', padding: '40px', borderRadius: 'var(--border-radius)', backdropFilter: 'blur(10px)' }}
        >
          <motion.h4 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
            style={{ color: 'var(--accent-gold)', letterSpacing: '2px', textTransform: 'uppercase', fontSize: '0.85rem', marginBottom: '15px', fontWeight: 600 }}
          >
            Odontologia Estética High-End
          </motion.h4>
          
          <h1 className="font-heading" style={{ fontSize: '3.5rem', marginBottom: '20px', color: 'var(--text-main)', letterSpacing: '-1px' }}>
            A Arte da <br/><span className="text-gold">Naturalidade</span> em Facetas de Resina.
          </h1>
          
          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginBottom: '40px', fontWeight: 300, lineHeight: 1.8 }}>
            Dra. Ziandra Montenegro, referência em transformar sorrisos com excelência, conforto e harmonia facial perfeita. Recupere sua confiança com um acabamento refinado e luxuoso.
          </p>
          
          <motion.a 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="https://wa.me/5521999999999" target="_blank" rel="noreferrer" 
            className="btn btn-primary"
            style={{ fontSize: '1rem', padding: '18px 40px' }}
          >
            Agendar minha avaliação
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
