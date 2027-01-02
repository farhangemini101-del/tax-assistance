import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';

import ScrollToTop from './components/ScrollToTop';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import FirmProfilePage from './pages/FirmProfilePage';
import ServicesPage from './pages/ServicesPage';
import ServiceCategoryPage from './pages/ServiceCategoryPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import IndustriesPage from './pages/IndustriesPage';
import TeamPage from './pages/TeamPage';
import LibraryPage from './pages/LibraryPage';
import TopicInsightsPage from './pages/TopicInsightsPage';
import InsightDetailPage from './pages/InsightDetailPage';
import CareerPage from './pages/CareerPage';
import ContactPage from './pages/ContactPage';
import AdminPage from './pages/AdminPage';
import NotFoundPage from './pages/NotFoundPage';
import StatutoryCommandWidget from './components/StatutoryCommandWidget';

function AppContent({ firmInfo, services, portfolio, clients, industries, team, libraryResources, vacancies, loading }) {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin') || location.pathname.startsWith('/cms');

  useEffect(() => {
    // Secret hotkey for administrators: Ctrl + Shift + A or Ctrl + Alt + A
    const handleKeyDown = (e) => {
      if (
        (e.ctrlKey && e.shiftKey && (e.key === 'A' || e.key === 'a')) ||
        (e.ctrlKey && e.altKey && (e.key === 'A' || e.key === 'a'))
      ) {
        e.preventDefault();
        window.location.href = '/admin';
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col selection:bg-amber-500 selection:text-white">
      {/* Hide public Navbar on CMS Admin routes */}
      {!isAdminRoute && <Navbar />}

      {/* Dynamic Route Pages */}
      <main className="flex-grow">
        <Routes>
          <Route 
            path="/" 
            element={
              <HomePage 
                firmInfo={firmInfo}
                services={services}
                portfolio={portfolio}
                clients={clients}
                team={team}
                libraryResources={libraryResources}
              />
            } 
          />
          
          <Route 
            path="/about" 
            element={<AboutPage team={team} />} 
          />
          
          <Route 
            path="/firm-profile" 
            element={<FirmProfilePage />} 
          />
          
          <Route 
            path="/services" 
            element={<ServicesPage />} 
          />
          
          <Route 
            path="/services/:serviceId" 
            element={<ServiceCategoryPage />} 
          />
          
          <Route 
            path="/services/:serviceId/:slug" 
            element={<ServiceDetailPage />} 
          />
          
          <Route 
            path="/portfolio" 
            element={<Navigate to="/firm-profile" replace />} 
          />
          
          <Route 
            path="/clients" 
            element={<IndustriesPage industries={industries} clients={clients} loading={loading} />} 
          />
          
          <Route 
            path="/team" 
            element={<TeamPage team={team} />} 
          />
          
          <Route 
            path="/library" 
            element={<LibraryPage resources={libraryResources} loading={loading} />} 
          />
          
          <Route 
            path="/library/:resourceId" 
            element={<InsightDetailPage key={location.pathname} resources={libraryResources} loading={loading} />} 
          />
          
          <Route 
            path="/tax-insights" 
            element={<TopicInsightsPage key="tax" topicId="tax" resources={libraryResources} loading={loading} />} 
          />
          
          <Route 
            path="/regulatory-insights" 
            element={<TopicInsightsPage key="regulatory" topicId="regulatory" resources={libraryResources} loading={loading} />} 
          />
          
          <Route 
            path="/career" 
            element={<CareerPage vacancies={vacancies} />} 
          />
          
          <Route 
            path="/contact" 
            element={<ContactPage />} 
          />

          {/* Hidden CMS Management Console */}
          <Route 
            path="/admin" 
            element={<AdminPage />} 
          />
          <Route 
            path="/cms" 
            element={<Navigate to="/admin" replace />} 
          />

          <Route 
            path="*" 
            element={<NotFoundPage />} 
          />
        </Routes>
      </main>
      {/* Compliance Desk pill; hidden on the homepage, where it covered content */}
      {!isAdminRoute && location.pathname !== '/' && <StatutoryCommandWidget />}

      {/* Hide public Footer on CMS Admin routes */}
      {!isAdminRoute && <Footer />}
    </div>
  );
}

export default function App() {
  // Global API states
  const [firmInfo, setFirmInfo] = useState(null);
  const [services, setServices] = useState([]);
  const [portfolio, setPortfolio] = useState([]);
  const [clients, setClients] = useState([]);
  const [industries, setIndustries] = useState([]);
  const [team, setTeam] = useState([]);
  const [libraryResources, setLibraryResources] = useState([]);
  const [vacancies, setVacancies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const [
          firmRes, 
          servicesRes, 
          portfolioRes, 
          clientsRes, 
          industriesRes, 
          teamRes, 
          libraryRes, 
          vacanciesRes
        ] = await Promise.all([
          fetch('/api/firm'),
          fetch('/api/services'),
          fetch('/api/portfolio'),
          fetch('/api/clients'),
          fetch('/api/industries'),
          fetch('/api/team'),
          fetch('/api/library'),
          fetch('/api/vacancies')
        ]);

        const [
          firmData, 
          servicesData, 
          portfolioData, 
          clientsData, 
          industriesData, 
          teamData, 
          libraryData, 
          vacanciesData
        ] = await Promise.all([
          firmRes.json(),
          servicesRes.json(),
          portfolioRes.json(),
          clientsRes.json(),
          industriesRes.json(),
          teamRes.json(),
          libraryRes.json(),
          vacanciesRes.json()
        ]);

        if (firmData.success) setFirmInfo(firmData.data);
        if (servicesData.success) setServices(servicesData.data);
        if (portfolioData.success) setPortfolio(portfolioData.data);
        if (clientsData.success) setClients(clientsData.data);
        if (industriesData.success) setIndustries(industriesData.data);
        if (teamData.success) setTeam(teamData.data);
        if (libraryData.success) setLibraryResources(libraryData.data);
        if (vacanciesData.success) setVacancies(vacanciesData.data);
      } catch (err) {
        console.error('Error fetching global data from API:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchInitialData();
  }, []);

  return (
    <Router>
      <ScrollToTop />
      <AppContent
        firmInfo={firmInfo}
        services={services}
        portfolio={portfolio}
        clients={clients}
        industries={industries}
        team={team}
        libraryResources={libraryResources}
        vacancies={vacancies}
        loading={loading}
      />
    </Router>
  );
}
