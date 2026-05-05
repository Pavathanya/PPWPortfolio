import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Box } from '@mui/material';
import Navbar from './components/common/Navbar';
import Home from './pages/Home';
import PrintView from './pages/PrintView';
import Footer from './components/common/Footer';
import ScrollToTop from './components/common/ScrollToTop';

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/print" element={<PrintView />} />
        {/* Single-page app: any route renders Home and the scroll manager will navigate to the right section */}
        <Route path="*" element={<Home />} />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', bgcolor: 'background.default' }}>
        <Navbar />
        <Box component="main" sx={{ flexGrow: 1 }}>
            <AnimatedRoutes />
          </Box>
        <Footer />
      </Box>
    </Router>
  );
}

export default App;
