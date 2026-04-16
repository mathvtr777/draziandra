import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock } from 'lucide-react';

const Contact = () => {
  return (
    <section className="section-padding" id="contact">
      <div className="container">
        
        <div className="text-center" style={{ marginBottom: '60px' }}>
          <h4 style={{ color: 'var(--accent-gold)', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.8rem', marginBottom: '10px' }}>
            Visite-nos
          </h4>
          <h2 className="section-title">Nossas Clínicas</h2>
          <div className="line-decorator line-center" />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ padding: '40px', backgroundColor: '#fff', borderRadius: 'var(--border-radius)', boxShadow: 'var(--shadow-premium)' }}
          >
            <h3 className="font-heading" style={{ fontSize: '1.6rem', marginBottom: '20px', color: 'var(--accent-gold)' }}>Natal / RN</h3>
            
            <div style={{ display: 'flex', gap: '15px', marginBottom: '15px' }}>
              <MapPin color="var(--text-muted)" size={20} />
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                HC Plaza, Rua Cel Auris Coelho, 285 <br/>
                Bloco 01, 8º Andar, Sala 805 <br/>
                Lagoa Nova, Natal-RN
              </p>
            </div>

            <div style={{ display: 'flex', gap: '15px', marginTop: '20px' }}>
              <Clock color="var(--text-muted)" size={20} />
              <div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>Seg a Sex: 08:00 - 17:30</p>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>Sáb: 09:00 - 12:00</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            style={{ padding: '40px', backgroundColor: '#fff', borderRadius: 'var(--border-radius)', boxShadow: 'var(--shadow-premium)' }}
          >
            <h3 className="font-heading" style={{ fontSize: '1.6rem', marginBottom: '20px', color: 'var(--accent-gold)' }}>Copacabana / RJ</h3>
            
            <div style={{ display: 'flex', gap: '15px', marginBottom: '15px' }}>
              <MapPin color="var(--text-muted)" size={20} />
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                Av. Nossa Sra. de Copacabana, 1018 <br/>
                Sala 1107 - Copacabana<br/>
                Rio de Janeiro-RJ
              </p>
            </div>

            <div style={{ display: 'flex', gap: '15px', marginTop: '20px' }}>
              <Clock color="var(--text-muted)" size={20} />
              <div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>Atendimento Premium Mediante Agendamento</p>
              </div>
            </div>
          </motion.div>

        </div>

        <div className="text-center" style={{ marginTop: '60px' }}>
          <motion.a 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="https://wa.me/5521999999999" 
            target="_blank" 
            rel="noreferrer" 
            className="btn btn-primary"
          >
            Agendar minha avaliação agora
          </motion.a>
        </div>

      </div>
    </section>
  );
};

export default Contact;
