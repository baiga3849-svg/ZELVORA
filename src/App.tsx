import React, { useEffect } from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Toast } from './components/Toast';
import { QuickViewModal } from './components/QuickViewModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { OrderSuccessModal } from './components/OrderSuccessModal';
import { AuthModal } from './components/AuthModal';

// Pages
import { HomePage } from './components/pages/HomePage';
import { ShopPage } from './components/pages/ShopPage';
import { ProductDetailPage } from './components/pages/ProductDetailPage';
import { AboutPage } from './components/pages/AboutPage';
import { ContactPage } from './components/pages/ContactPage';
import { TrackOrderPage } from './components/pages/TrackOrderPage';
import { AccountPage } from './components/pages/AccountPage';
import { AdminDashboard } from './components/admin/AdminDashboard';

const MainContent: React.FC = () => {
  const { currentPage, setCurrentPage, currentUser, loginAsDemoAdmin, addToast } = useStore();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  // Secret Owner Keyboard Shortcut: Press Alt + A or Ctrl + Shift + A anywhere to toggle Admin Panel
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.altKey && (e.key === 'a' || e.key === 'A')) || (e.ctrlKey && e.shiftKey && (e.key === 'a' || e.key === 'A'))) {
        e.preventDefault();
        if (currentPage === 'admin') {
          setCurrentPage('home');
        } else {
          if (!currentUser || currentUser.role !== 'admin') {
            loginAsDemoAdmin();
          }
          setCurrentPage('admin');
          addToast('Executive Admin Access', 'Opened store management panel.', 'success');
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentPage, currentUser, setCurrentPage, loginAsDemoAdmin, addToast]);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans selection:bg-amber-500 selection:text-zinc-950">
      {/* Toast notifications container */}
      <Toast />

      {/* Persistent Top Navigation (Hidden in Full Admin mode for clean executive UI, but accessible via Admin toggle) */}
      {currentPage !== 'admin' && <Header />}

      {/* Main Page Routing */}
      <main className="flex-1">
        {currentPage === 'home' && <HomePage />}
        {currentPage === 'shop' && <ShopPage />}
        {currentPage === 'product-detail' && <ProductDetailPage />}
        {currentPage === 'about' && <AboutPage />}
        {currentPage === 'contact' && <ContactPage />}
        {currentPage === 'track' && <TrackOrderPage />}
        {currentPage === 'account' && <AccountPage />}
        {currentPage === 'admin' && <AdminDashboard />}
      </main>

      {/* Persistent Footer */}
      {currentPage !== 'admin' && <Footer />}

      {/* Modals & Overlays */}
      <QuickViewModal />
      <CartDrawer />
      <CheckoutModal />
      <OrderSuccessModal />
      <AuthModal />

      {/* Floating 24/7 WhatsApp Concierge */}
      <FloatingWhatsApp />
    </div>
  );
};

export function App() {
  return (
    <StoreProvider>
      <MainContent />
    </StoreProvider>
  );
}

export default App;
