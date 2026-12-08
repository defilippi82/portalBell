import React from 'react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        backgroundColor: '#1e293b',
        color: '#f8fafc',
        textAlign: 'center',
        padding: '16px 12px',
        marginTop: 'auto',
        fontFamily: 'sans-serif',
        fontSize: '13px',
      }}
    >
      <img
        src="/img/logo-grisSin-fondo.png"
        width="56"
        height="56"
        alt="Logo PortalBell"
        loading="lazy"
        style={{ marginBottom: '6px' }}
      />
      <div style={{ fontWeight: 600, marginBottom: '4px' }}>PortalBell - Producto de PortalBarrios</div>
      <div style={{ opacity: 0.75, marginBottom: '6px' }}>
        Timbre inteligente multiedificio · © {year}
      </div>
      <Link to="/privacidad" style={{ color: '#93c5fd', textDecoration: 'underline' }}>
        Política de Privacidad
      </Link>
    </footer>
  );
};
