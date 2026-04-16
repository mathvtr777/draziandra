import React from 'react';
import { motion } from 'framer-motion';

const HowItWorks = () => {
  const steps = [
    { num: '01', title: 'Avaliação Presencial', desc: 'Conhecemos sua história, seus desejos e realizamos um exame minucioso da sua saúde bucal e proporções faciais.' },
    { num: '02', title: 'Planejamento Digital', desc: 'Seu novo sorriso é desenhado digitalmente. Assim, analisamos juntos a viabilidade e previsibilidade do resultado final.' },
    { num: '03', title: 'Execução do Tratamento', desc: 'Com extremo cuidado preservador, realizamos o preparo e a confecção artística das facetas ou lentes em consultório.' },
    { num: '04', title: 'Acompanhamento', desc: 'Cuidamos do seu sorriso a longo prazo com retornos periódicos focados na manutenção do polimento e saúde.' }
  ];

  return (
    <section className="section-padding bg-secondary" id="how-it-works">
      <div className="container">
        <div className="text-center">
          <h4 style={{ color: 'var(--accent-gold)', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.8rem', marginBottom: '10px' }}>
            Metodologia
          </h4>
          <h2 className="section-title">Como Funciona</h2>
          <div className="line-decorator line-center" />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px', maxWidth: '800px', margin: '50px auto 0' }}>
          {steps.map((step, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              style={{ display: 'flex', gap: '20px', backgroundColor: '#fff', padding: '30px', borderRadius: 'var(--border-radius)', boxShadow: 'var(--shadow-premium)', alignItems: 'flex-start' }}
            >
              <div style={{
                fontFamily: "'Cinzel', serif", 
                fontSize: '2rem', 
                color: 'var(--accent-rose)', 
                fontWeight: 600,
                lineHeight: 1
              }}>
                {step.num}
              </div>
              <div>
                <h4 style={{ fontSize: '1.2rem', marginBottom: '8px', color: 'var(--text-main)' }}>{step.title}</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', fontWeight: 300 }}>{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
