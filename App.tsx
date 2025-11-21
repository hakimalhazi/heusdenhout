import React from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AccessibilityTools from './components/AccessibilityTools';
import Home from './pages/Home';
import News from './pages/News';
import Projects from './pages/Projects';
import Activities from './pages/Activities';
import Report from './pages/Report';
import Contact from './pages/Contact';
import Members from './pages/Members';
import VillagePortal from './pages/VillagePortal';
import Vision from './pages/Vision';
import About from './pages/About';

// ScrollToTop component to handle scroll position on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen relative">
        <AccessibilityTools />
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/nieuws" element={<News />} />
            <Route path="/projecten" element={<Projects />} />
            <Route path="/activiteiten" element={<Activities />} />
            <Route path="/meldpunt" element={<Report />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/leden" element={<Members />} />
            <Route path="/dorpsportaal" element={<VillagePortal />} />
            <Route path="/visie" element={<Vision />} />
            <Route path="/over-ons" element={<About />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;