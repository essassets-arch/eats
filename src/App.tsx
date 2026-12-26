import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { CookieConsentBanner } from './components/CookieConsentBanner';
import { IntroOverlay } from './components/IntroOverlay';
import { Home01Page } from './pages/Home01Page';
import { Home02Page } from './pages/Home02Page';
import { About01Page } from './pages/About01Page';
import { ContactPage } from './pages/ContactPage';
import { AllProductsPage } from './pages/AllProductsPage';
import { CategoryAllProductsPage } from './pages/CategoryAllProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { BlogArticlePage } from './pages/BlogArticlePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ProtectedPage } from './pages/ProtectedPage';
import { PrivacyPage, TermsPage } from './pages/LegalPage';

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home01Page />} />
      <Route path="/home-02" element={<Home02Page />} />
      <Route path="/about-01" element={<About01Page />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/all-products" element={<AllProductsPage />} />
      <Route path="/category/all-products" element={<CategoryAllProductsPage />} />
      <Route path="/product/:slug" element={<ProductDetailPage />} />
      <Route path="/blog-article/:slug" element={<BlogArticlePage />} />
      <Route path="/privacy" element={<PrivacyPage />} />
      <Route path="/terms" element={<TermsPage />} />
      <Route path="/404" element={<NotFoundPage />} />
      <Route path="/401" element={<ProtectedPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export function App() {
  const baseUrl = import.meta.env.BASE_URL || '/';
  const basename = baseUrl === '/' ? undefined : baseUrl.replace(/\/+$/, '');

  return (
    <ErrorBoundary>
      <BrowserRouter basename={basename}>
        <CartProvider>
          <IntroOverlay />
          <AppRoutes />
          <CookieConsentBanner />
        </CartProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
