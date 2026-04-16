import React from 'react';
import { Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer style={{ backgroundColor: '#111', color: '#888', padding: '60px 0 20px', borderTop: '2px solid var(--accent-gold)' }}>
      <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
        <img 
          src="https://draziandramontenegro.com.br/wp-content/uploads/2022/09/Logo-Dourada-Transparente-1.png" 
          alt="Logo Dourada" 
          style={{ height: '50px', marginBottom: '20px', opacity: 0.8 }}
        />
        <p style={{ maxWidth: '400px', marginBottom: '30px', fontWeight: 300, fontSize: '0.9rem' }}>
          Odontologia estética de alto padrão. Referência em facetas de resina naturais.
        </p>

        <a 
          href="https://instagram.com/dra.ziandramontenegro" 
          target="_blank" 
          rel="noreferrer"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', color: 'var(--accent-gold)', marginBottom: '40px', border: '1px solid rgba(192, 154, 91, 0.3)', padding: '10px 20px', borderRadius: '50px' }}
        >
          <Instagram size={18} />
          <span>Acompanhe no Instagram</span>
        </a>

        <div style={{ width: '100%', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '20px', fontSize: '0.8rem' }}>
          &copy; {new Date().getFullYear()} – Dra. Ziandra Montenegro. CRO 5368. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
