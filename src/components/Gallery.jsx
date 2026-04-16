import React from 'react';
import { motion } from 'framer-motion';

const Gallery = () => {
  const images = [
    "https://draziandramontenegro.com.br/wp-content/uploads/2022/09/IMG_8512-1.jpg",
    "https://draziandramontenegro.com.br/wp-content/uploads/2022/09/dente-lapis-1.jpg",
    "https://draziandramontenegro.com.br/wp-content/uploads/2022/09/dente-espaco.jpg",
    "https://draziandramontenegro.com.br/wp-content/uploads/2022/09/dente-manicure-1.jpg",
    "https://draziandramontenegro.com.br/wp-content/uploads/2022/09/foto-japa-1.jpg",
    "https://draziandramontenegro.com.br/wp-content/uploads/2022/09/dente-rodrigo-1.jpg"
  ];

  return (
    <section className="section-padding" id="gallery">
      <div className="container">
        <div className="text-center">
           <h4 style={{ color: 'var(--accent-gold)', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.8rem', marginBottom: '10px' }}>
            Portfólio Clínico
          </h4>
          <h2 className="section-title">Resultados de Excelência</h2>
          <div className="line-decorator line-center" />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px', marginTop: '50px' }}>
          {images.map((src, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              style={{
                borderRadius: 'var(--border-radius)',
                overflow: 'hidden',
                boxShadow: 'var(--shadow-premium)',
                aspectRatio: '1/1'
              }}
            >
              <img 
                src={src} 
                alt={`Trabalho Dra Ziandra ${index}`} 
                style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }} 
              />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Gallery;
