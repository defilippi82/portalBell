import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import VisitanteView from './components/VisitanteView';
import ResidenteView from './components/ResidenteView';
import UsuariosUFView from './components/UsuariosUFView';
import { Privacidad } from './components/privacidad';
import { Footer } from './components/Footer';

function HomeRedirect() {
  const navigate = useNavigate();

  useEffect(() => {
    const ufGuardada = localStorage.getItem('portal_uf');
    const tokenGuardado = localStorage.getItem('portal_token');

    if (ufGuardada && tokenGuardado) {
      navigate(`/residente?uf=${ufGuardada}&token=${tokenGuardado}`, { replace: true });
    }
  }, [navigate]);

  return <VisitanteView />;
}

export default function App() {
  return (
    <Router>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <main style={{ flex: 1, marginBottom: '40px' }}>
          <Routes>
            <Route path="/" element={<HomeRedirect />} />
            <Route path="/timbre" element={<VisitanteView />} />
            <Route path="/visitante" element={<VisitanteView />} />
            <Route path="/residente" element={<ResidenteView />} />
            <Route path="/administrador" element={<UsuariosUFView />} />
            <Route path="/privacidad" element={<Privacidad />} />
            {/* El comodín "*" siempre debe ir al final */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}