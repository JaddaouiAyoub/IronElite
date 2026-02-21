import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Navbar, Footer, ScrollProgress, BackToTop } from '@/components/layout';
import { Home, About, Programs, Pricing, Blog, Contact, MemberDashboard } from '@/pages';

// Page transition wrapper
function PageTransition({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

function AppContent() {
  return (
    <div className="relative min-h-screen bg-elite-dark">
      <ScrollProgress />
      <Navbar />
      
      <main>
        <Routes>
          <Route 
            path="/" 
            element={
              <PageTransition>
                <Home />
              </PageTransition>
            } 
          />
          <Route 
            path="/about" 
            element={
              <PageTransition>
                <About />
              </PageTransition>
            } 
          />
          <Route 
            path="/programs" 
            element={
              <PageTransition>
                <Programs />
              </PageTransition>
            } 
          />
          <Route 
            path="/pricing" 
            element={
              <PageTransition>
                <Pricing />
              </PageTransition>
            } 
          />
          <Route 
            path="/blog" 
            element={
              <PageTransition>
                <Blog />
              </PageTransition>
            } 
          />
          <Route 
            path="/contact" 
            element={
              <PageTransition>
                <Contact />
              </PageTransition>
            } 
          />
          <Route 
            path="/member" 
            element={
              <PageTransition>
                <MemberDashboard />
              </PageTransition>
            } 
          />
        </Routes>
      </main>
      
      <Footer />
      <BackToTop />
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
