import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import imgLentes from '../../imagens/lentes de resina.png';
import imgClareamento from '../../imagens/clareamento dental.png';
import imgImplantes from '../../imagens/Reabilitação e Implantes.png';
const Services = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section className="section-padding" id="services">
      <div className="container">
        <div className="text-center">
          <h4 style={{ color: 'var(--accent-gold)', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.8rem', marginBottom: '10px' }}>
            Nossas Especialidades
          </h4>
          <h2 className="section-title">Estética Dental Premium</h2>
          <div className="line-decorator line-center" />
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px', marginTop: '60px' }}
        >

          {/* Destaque Principal: Facetas em Resina */}
          <motion.div variants={itemVariants} style={{
            gridColumn: '1 / -1', // Span all columns (full width or larger)
            backgroundColor: 'var(--bg-secondary)',
            padding: '50px',
            borderRadius: 'var(--border-radius)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            boxShadow: 'var(--shadow-premium)',
            border: '1px solid rgba(216, 180, 180, 0.2)'
          }}>
            <Sparkles size={48} color="var(--accent-gold)" style={{ marginBottom: '20px' }} strokeWidth={1.5} />
            <h3 className="font-heading" style={{ fontSize: '2rem', marginBottom: '15px' }}>Facetas em Resina</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '800px', fontWeight: 300 }}>
              A transformação do seu sorriso em poucas horas. Dentes alinhados, brancos e desenhados à mão com
              completa ausência de dor, <strong>foco em preservação (sem desgaste severo)</strong> e uma altíssima
              durabilidade. O serviço assinatura que tornou a Dra. Ziandra uma referência absoluta.
            </p>
          </motion.div>

          {/* Outros Serviços */}
          <motion.div variants={itemVariants} style={cardStyle}>
            <img src={imgLentes} alt="Lentes de Resina ícone" style={{ ...iconStyle, width: '60px', height: 'auto', objectFit: 'contain' }} />
            <h4 style={cardTitleStyle}>Lentes de Resina</h4>
            <p style={cardTextStyle}>Técnica natural avançada para um acabamento translúcido e perfeitamente integrado à face.</p>
          </motion.div>

          <motion.div variants={itemVariants} style={cardStyle}>
            <img src={imgClareamento} alt="Clareamento Dental ícone" style={{ ...iconStyle, width: '100px', height: 'auto', objectFit: 'contain' }} />
            <h4 style={cardTitleStyle}>Clareamento Dental</h4>
            <p style={cardTextStyle}>Protocolos sem sensibilidade para exaltar a brancura autêntica dos seus dentes originais.</p>
          </motion.div>

          <motion.div variants={itemVariants} style={cardStyle}>
            <img src={imgImplantes} alt="Reabilitação e Implantes ícone" style={{ ...iconStyle, width: '100px', height: 'auto', objectFit: 'contain' }} />
            <h4 style={cardTitleStyle}>Reabilitação e Implantes</h4>
            <p style={cardTextStyle}>Restaurações estéticas de alta performance e implantes (gôndola fixa) para restaurar sua função.</p>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
};

// Internal styles for standard secondary service cards
const cardStyle = {
  backgroundColor: '#fff',
  padding: '40px 30px',
  borderRadius: 'var(--border-radius)',
  boxShadow: 'var(--shadow-premium)',
  transition: 'transform 0.3s ease',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  textAlign: 'center'
};

const iconStyle = { marginBottom: '20px' };
const cardTitleStyle = { fontFamily: "'Cinzel', serif", fontSize: '1.3rem', marginBottom: '15px', color: 'var(--text-main)' };
const cardTextStyle = { color: 'var(--text-muted)', fontWeight: 300, fontSize: '0.95rem' };

export default Services;
