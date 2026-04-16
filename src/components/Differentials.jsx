import React from 'react';
import { motion } from 'framer-motion';
import { Feather, Star, UserCheck, Shield } from 'lucide-react';

const Card = ({ icon: Icon, title, description, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay }}
      viewport={{ once: true }}
      whileHover={{ 
        y: -10,
        backgroundColor: "rgba(255, 255, 255, 0.05)",
        borderColor: "rgba(197, 160, 89, 0.4)"
      }}
      style={{
        padding: '32px',
        borderRadius: '12px',
        backgroundColor: 'rgba(255, 255, 255, 0.03)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        transition: 'background-color 0.3s, border-color 0.3s',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        height: '100%',
        cursor: 'default'
      }}
    >
      <div style={{ color: 'var(--accent-gold)', transition: 'transform 0.5s' }} className="icon-wrapper">
        <Icon size={32} strokeWidth={1.5} />
      </div>
      
      <h3 style={{
        color: '#ffffff',
        fontFamily: "'Cinzel', serif",
        fontSize: '1.25rem',
        letterSpacing: '0.05em',
        textTransform: 'uppercase',
        fontWeight: 500
      }}>
        {title}
      </h3>
      
      <p style={{
        color: '#9ca3af',
        lineHeight: 1.6,
        fontSize: '0.95rem',
        fontWeight: 300
      }}>
        {description}
      </p>
    </motion.div>
  );
};

export default function Differentials() {
  const differentials = [
    {
      icon: Feather,
      title: "Técnica com Naturalidade",
      description: "Foco absoluto em esculpir seu sorriso de forma que pareça indetectável, com anatomia e textura reais."
    },
    {
      icon: Star,
      title: "Acabamento Refinado",
      description: "Excelência em materiais e polimento sutil que reflete a luz exatamente como um dente perfeito."
    },
    {
      icon: UserCheck,
      title: "Planejamento Estético",
      description: "Muito além dos dentes: avaliamos a harmonia do seu sorriso com seu rosto, lábios e personalidade."
    },
    {
      icon: Shield,
      title: "Conforto Absoluto",
      description: "Procedimento humanizado, livre de ansiedade, em um ambiente decorado para promover calma e luxo."
    }
  ];

  return (
    <div style={{
      backgroundColor: '#1A1A1A', /* Dark premium background */
      color: '#ffffff',
      overflowX: 'hidden',
      position: 'relative'
    }} id="differentials">
      
      <main className="container" style={{
        paddingTop: '100px',
        paddingBottom: '100px',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '80px',
        alignItems: 'center'
      }}>
        
        {/* Lado Esquerdo - Texto de Cabeçalho */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <span style={{
              color: 'var(--accent-gold)',
              letterSpacing: '0.3em',
              fontSize: '0.875rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              display: 'block',
              marginBottom: '16px'
            }}>
              A Experiência
            </span>
            <h2 style={{
              fontSize: '3rem',
              fontFamily: "'Cinzel', serif",
              fontWeight: 400,
              lineHeight: 1.2,
              marginBottom: '32px'
            }}>
              DIFERENCIAIS DE <br />
              <span style={{ fontStyle: 'italic', fontWeight: 300 }}>UM ATENDIMENTO</span> <br />
              HIGH-END
            </h2>
            
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: 80 }}
              transition={{ duration: 1, delay: 0.5 }}
              style={{
                height: '4px',
                backgroundColor: 'var(--accent-gold)',
                marginBottom: '40px'
              }} 
            />
            
            <p style={{
              color: '#9ca3af',
              fontSize: '1.125rem',
              lineHeight: 1.6,
              maxWidth: '450px',
              fontWeight: 300
            }}>
              Na nossa clínica, cada etapa do seu tratamento é planejada com precisão. 
              Nosso modelo foge do formato "linha de montagem", entregando resultados genuinamente artesanais.
            </p>
          </motion.div>
        </div>

        {/* Lado Direito - Grid de Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '32px'
        }}>
          {differentials.map((item, index) => (
            <Card 
              key={index} 
              {...item} 
              delay={0.2 * index} 
            />
          ))}
        </div>
      </main>

      <style>{`
        .icon-wrapper:hover {
          transform: scale(1.1);
        }
      `}</style>
    </div>
  );
}
