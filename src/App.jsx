import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import CardNav from './components/nav/CardNav';
import LoadingScreen from './components/loading/LoadingScreen';
import ClickSpark from './components/clickspark/ClickSpark';
import Home from './pages/Home';
import Work from './pages/Work';
import Contact from './pages/Contact';
import Category from './pages/Category';
import Services from './pages/Services';
import { categoryList } from './data/categories';

function AnimatedRoutes({ showLoading, onLoadingComplete }) {
  const location = useLocation();

  return (
    <>
      {showLoading && <LoadingScreen onComplete={onLoadingComplete} />}
      <CardNav />
      <ClickSpark
        sparkColor="#720F14"
        sparkSize={8}
        sparkRadius={12}
        sparkCount={6}
        duration={350}
        easing="ease-out"
        extraScale={1.0}
      >
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/work" element={<Work />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/services" element={<Services />} />
            {categoryList.filter((c) => c.id !== 'design').map((c) => (
              <Route key={c.id} path={c.path} element={<Category id={c.id} />} />
            ))}
            <Route path="/design" element={<Navigate to="/work" replace />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AnimatePresence>
      </ClickSpark>
    </>
  );
}

function App() {
  const [showLoading, setShowLoading] = useState(false);

  useEffect(() => {
    // Show the video intro on direct Home loads and browser refreshes.
    // In-app navigation still stays instant because this only runs on mount.
    if (window.location.pathname === '/') {
      setShowLoading(true);
    }
  }, []);

  const handleLoadingComplete = () => {
    if (window.location.pathname === '/') {
      window.scrollTo(0, 0);
    }
    setShowLoading(false);
  };

  return (
    <Router>
      <AnimatedRoutes
        showLoading={showLoading}
        onLoadingComplete={handleLoadingComplete}
      />
    </Router>
  );
}

export default App;
