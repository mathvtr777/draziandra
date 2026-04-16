import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const Testimonials = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const testimonials = [
    "https://draziandramontenegro.com.br/wp-content/uploads/2022/10/7.jpg",
    "https://draziandramontenegro.com.br/wp-content/uploads/2022/10/8.jpg",
    "https://draziandramontenegro.com.br/wp-content/uploads/2022/10/9.jpg",
    "https://draziandramontenegro.com.br/wp-content/uploads/2022/10/IMG_0265.jpg",
    "https://draziandramontenegro.com.br/wp-content/uploads/2022/10/2.jpg",
  ];

  return (
    <section className="section-padding bg-dark" id="testimonials" style={{ overflow: 'hidden' }} ref={ref}>
      <div className="container text-center">
        <h4 style={{ color: 'var(--accent-gold)', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.8rem', marginBottom: '10px' }}>
          Prova Social
        </h4>
        <h2 className="section-title text-light" style={{ color: '#fff' }}>Depoimentos e Relatos</h2>
        <div className="line-decorator line-center" />
      </div>

      <div style={{ marginTop: '50px', position: 'relative' }}>
        <div style={{ 
          display: 'flex', 
          gap: '20px', 
          padding: '20px 5vw',
          overflowX: 'auto',
          scrollSnapType: 'x mandatory',
          scrollbarWidth: 'none'
        }}>
          {testimonials.map((img, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: idx * 0.15, duration: 0.6 }}
              style={{
                flex: '0 0 auto',
                width: '350px',
                height: '400px',
                scrollSnapAlign: 'center',
                borderRadius: 'var(--border-radius)',
                overflow: 'hidden',
                boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                backgroundColor: '#fff'
              }}
            >
              <img src={img} alt="Prova social paciente" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
