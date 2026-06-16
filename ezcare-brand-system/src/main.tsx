import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App.tsx';
import PatientView from './pages/PatientView.tsx';
import MarketingPage from './pages/MarketingPage.tsx';
import CorporatePage from './pages/CorporatePage.tsx';
import RevenueOpportunity from './pages/RevenueOpportunity.tsx';
import FourOutcomes from './pages/FourOutcomes.tsx';
import ZeroAcquisition from './pages/ZeroAcquisition.tsx';
import DeckPresentation from './pages/DeckPresentation.tsx';
import ColorPalette from './pages/ColorPalette.tsx';
import DesignSystem from './pages/DesignSystem.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/patient" element={<PatientView />} />
        <Route path="/marketing" element={<MarketingPage />} />
        <Route path="/corporate" element={<CorporatePage />} />
        <Route path="/revenue-opportunity" element={<RevenueOpportunity />} />
        <Route path="/four-outcomes" element={<FourOutcomes />} />
        <Route path="/zero-acquisition" element={<ZeroAcquisition />} />
        <Route path="/deck" element={<DeckPresentation />} />
        <Route path="/palette" element={<ColorPalette />} />
        <Route path="/design-system" element={<DesignSystem />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
