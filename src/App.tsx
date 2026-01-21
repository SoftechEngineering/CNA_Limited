import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import AboutUsPage from './pages/AboutUs/AboutUsPage';
import ChairmansMessagePage from './pages/AboutUs/ChairmansMessagePage';
import CorporateProfilePage from './pages/AboutUs/CorporateProfilePage';
import HistoryPage from './pages/AboutUs/HistoryPage';
import BoardOfDirectorsPage from './pages/AboutUs/BoardOfDirectorsPage';
import SeniorManagementPage from './pages/AboutUs/SeniorManagementPage';
import ManagementPage from './pages/AboutUs/ManagementPage';
import ComprehensiveDesignServicePage from './pages/DiversifiedPortfolio/ComprehensiveDesignServicePage';
import AdvancedSupervisionServicePage from './pages/DiversifiedPortfolio/AdvancedSupervisionServicePage';
import AdvancedHvacServicePage from './pages/DiversifiedPortfolio/AdvancedHvacServicePage';
import VerticalTransportationServicePage from './pages/DiversifiedPortfolio/VerticalTransportationServicePage';
import ElectricalServicePage from './pages/DiversifiedPortfolio/ElectricalServicePage';
import InfrastructureWorksPage from './pages/DiversifiedPortfolio/InfrastructureWorksPage';
import CorporateCulturePage from './pages/CorporateCulture/CorporateCulturePage';
import './styles/fullpage.css';
import './App.css';
import './styles/reset.css';
import './styles/main.css';
import './styles/header.css';
import './styles/footer.css';
import './styles/index.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about-us" element={<AboutUsPage />} />
        <Route path="/about-us/chairmans-message" element={<ChairmansMessagePage />} />
        <Route path="/about-us/corporate-profile" element={<CorporateProfilePage />} />
        <Route path="/about-us/history" element={<HistoryPage />} />
        <Route path="/about-us/board-of-directors" element={<BoardOfDirectorsPage />} />
        <Route path="/about-us/senior-management" element={<SeniorManagementPage />} />
        <Route path="/about-us/management" element={<ManagementPage />} />
        <Route path="/diversified-portfolio/comprehensive-design-service" element={<ComprehensiveDesignServicePage />} />
        <Route path="/diversified-portfolio/advanced-supervision-service" element={<AdvancedSupervisionServicePage />} />
        <Route path="/diversified-portfolio/advanced-hvac-service" element={<AdvancedHvacServicePage />} />
        <Route path="/diversified-portfolio/vertical-transportation-service" element={<VerticalTransportationServicePage />} />
        <Route path="/diversified-portfolio/electrical-service" element={<ElectricalServicePage />} />
        <Route path="/diversified-portfolio/infrastructure-works" element={<InfrastructureWorksPage />} />
        <Route path="/corporate-culture" element={<CorporateCulturePage />} />
      </Routes>
    </Router>
  );
}

export default App;
