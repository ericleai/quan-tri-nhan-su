import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import Dashboard from './pages/Dashboard';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import KeywordDashboard from './pages/KeywordDashboard';
import Employees from './pages/Employees';
import Tasks from './pages/Tasks';
import TeamManagement from './pages/TeamManagement';
import CoffeeWall from './pages/CoffeeWall';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AccountSettings from './pages/AccountSettings';
import PricingPage from './pages/PricingPage';
import GuidePage from './pages/GuidePage';
import SupportPage from './pages/SupportPage';
import ContactPage from './pages/ContactPage';
import TermsPage from './pages/TermsPage';
import PrivacyPage from './pages/PrivacyPage';
import AboutPage from './pages/AboutPage';
import { StoreProvider } from './context/StoreContext';

// Layout for authenticated pages (with sidebar and header)
const AuthLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 md:ml-64 transition-all duration-300 relative flex flex-col">
        <Header
          title="Quản trị nhân sự"
          onMenuClick={() => setSidebarOpen(true)}
        />

        <main className="p-6 flex-1 bg-slate-50">
          {children}
        </main>
      </div>
    </div>
  );
};

const App = () => {
  return (
    <StoreProvider>
      <Router>
        <Routes>
          {/* Public Routes (no sidebar/header) */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/dang-nhap/" element={<LoginPage />} />
          <Route path="/dang-ky/" element={<RegisterPage />} />
          <Route path="/bang-gia/" element={<PricingPage />} />
          <Route path="/huong-dan/" element={<GuidePage />} />
          <Route path="/ho-tro/" element={<SupportPage />} />
          <Route path="/lien-he/" element={<ContactPage />} />
          <Route path="/dieu-khoan/" element={<TermsPage />} />
          <Route path="/bao-mat/" element={<PrivacyPage />} />
          <Route path="/gioi-thieu/" element={<AboutPage />} />

          {/* Authenticated Routes (with sidebar/header) */}
          <Route path="/tong-quan/" element={<AuthLayout><Dashboard /></AuthLayout>} />
          <Route path="/du-an/" element={<AuthLayout><Projects /></AuthLayout>} />
          <Route path="/du-an/:id/" element={<AuthLayout><ProjectDetail /></AuthLayout>} />
          <Route path="/du-an/:id/keywords/" element={<AuthLayout><KeywordDashboard /></AuthLayout>} />
          <Route path="/nhan-su/" element={<AuthLayout><Employees /></AuthLayout>} />
          <Route path="/cong-viec/" element={<AuthLayout><Tasks /></AuthLayout>} />
          <Route path="/quan-ly-team/" element={<AuthLayout><TeamManagement /></AuthLayout>} />
          <Route path="/vinh-danh/" element={<AuthLayout><CoffeeWall /></AuthLayout>} />
          <Route path="/tai-khoan/" element={<AuthLayout><AccountSettings /></AuthLayout>} />
        </Routes>
      </Router>
    </StoreProvider>
  );
};

export default App;
