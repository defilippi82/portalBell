import React, { useEffect, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { Footer } from './components/Footer';

const VisitanteView = lazy(() => import('./components/VisitanteView'));
const ResidenteView = lazy(() => import('./components/ResidenteView'));
const UsuariosUFView = lazy(() => import('./components/UsuariosUFView'));
const Privacidad = lazy(() =>
  import('./components/privacidad').then((m) => ({ default: m.Privacidad }))
);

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

const CargandoVista = () => (
  <div style={{ padding: '40px 20px', textAlign: 'center', fontFamily: 'sans-serif', color: '#555' }}>
    Cargando...
  </div>
);

export default function App() {
  return (
    <Router>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <main style={{ flex: 1 }}>
          <Suspense fallback={<CargandoVista />}>
            <Routes>
              <Route path="/" element={<HomeRedirect />} />
              <Route path="/timbre" element={<VisitanteView />} />
              <Route path="/visitante" element={<VisitanteView />} />
              <Route path="/residente" element={<ResidenteView />} />
              <Route path="/administrador" element={<UsuariosUFView />} />
              <Route path="/privacidad" element={<Privacidad />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </main>

        <Footer />
      </div>
    </Router>
  );
}
