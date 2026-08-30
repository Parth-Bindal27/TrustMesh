
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import EvidenceMesh from './pages/EvidenceMesh';
import TrustVector from './pages/TrustVector';
import StressSimulator from './pages/StressSimulator';
import LiquidityEngine from './pages/LiquidityEngine';
import CreditEscalator from './pages/CreditEscalator';
import TrustTimeline from './pages/TrustTimeline';
import Settings from './pages/Settings';
import Auth from './pages/Auth';
import CreditRequest from './pages/CreditRequest';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Landing />} />
          <Route path="auth" element={<Auth />} />
          <Route path="credit-request" element={<CreditRequest />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="evidence" element={<EvidenceMesh />} />
          <Route path="trust" element={<TrustVector />} />
          <Route path="stress" element={<StressSimulator />} />
          <Route path="liquidity" element={<LiquidityEngine />} />
          <Route path="escalator" element={<CreditEscalator />} />
          <Route path="timeline" element={<TrustTimeline />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
