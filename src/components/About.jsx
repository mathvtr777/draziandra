import React from 'react';
import { motion } from 'framer-motion';
import fotoProfissional from '../../imagens/foto2.png';

const About = () => {
  return (
    <section className="section-padding bg-secondary" id="about">
      <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '60px', alignItems: 'center' }}>
        
        <motion.div 
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          style={{ position: 'relative' }}
        >
          <div style={{ position: 'absolute', top: '-15px', left: '-15px', right: '15px', bottom: '15px', border: '1px solid var(--accent-gold)', borderRadius: 'var(--border-radius)' }} />
          <img 
            src={fotoProfissional} 
            alt="Dra. Ziandra Montenegro" 
            style={{ width: '100%', borderRadius: 'var(--border-radius)', position: 'relative', zIndex: 2, boxShadow: 'var(--shadow-premium)' }}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h4 style={{ color: 'var(--accent-gold)', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.8rem', marginBottom: '10px' }}>
            A Profissional
          </h4>
          <h2 className="section-title">Dra. Ziandra Montenegro</h2>
          <div className="line-decorator" />
          
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', marginBottom: '20px', fontWeight: 300 }}>
            <strong style={{ color: 'var(--text-main)', fontWeight: 500 }}>CRO: 5368 – Natal/RN</strong>
          </p>
          
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', marginBottom: '20px', fontWeight: 300, lineHeight: 1.8 }}>
            Mais do que transformar sorrisos, minha missão é devolver a autoestima através de um 
            cuidado minucioso, focado em <strong>técnica, estética e naturalidade</strong>.
          </p>
          
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', marginBottom: '30px', fontWeight: 300, lineHeight: 1.8 }}>
            Como referência em Facetas em Resina, dedico-me a entregar resultados que ressaltam a 
            beleza individual de cada paciente. Acredito em um atendimento acolhedor, transparente 
            e altamente sofisticado, garantindo uma experiência luxuosa e confortável do início ao fim.
          </p>
          
          <img 
            src="https://draziandramontenegro.com.br/wp-content/uploads/2022/10/LOGO-ZM-300x300.jpg" 
            alt="Assinatura/Logo Dra Ziandra" 
            style={{ width: '120px', mixBlendMode: 'multiply', opacity: 0.8 }}
          />
        </motion.div>

      </div>
    </section>
  );
};

export default About;
