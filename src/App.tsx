import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'sonner';

// Customer Pages
const HomePage = lazy(() => import('./pages/customer/HomePage'));
const ProductDetailPage = lazy(() => import('./pages/customer/ProductDetailPage'));
const CartPage = lazy(() => import('./pages/customer/CartPage'));
const CheckoutPage = lazy(() => import('./pages/customer/CheckoutPage'));
const OrderHistoryPage = lazy(() => import('./pages/customer/OrderHistoryPage'));
const OrderTrackingPage = lazy(() => import('./pages/customer/OrderTrackingPage'));
const SearchPage = lazy(() => import('./pages/customer/SearchPage'));
const CategoryPage = lazy(() => import('./pages/customer/CategoryPage'));
const WishlistPage = lazy(() => import('./pages/customer/WishlistPage'));
const ProfilePage = lazy(() => import('./pages/customer/ProfilePage'));

// Auth Pages
const LoginPage = lazy(() => import('./pages/auth/LoginPage'));

// Seller Pages
const SellerDashboard = lazy(() => import('./pages/seller/SellerDashboard'));
const ProductManagement = lazy(() => import('./pages/seller/ProductManagement'));
const OrderManagement = lazy(() => import('./pages/seller/OrderManagement'));

// Admin Pages
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const UserManagement = lazy(() => import('./pages/admin/UserManagement'));
const ProductApproval = lazy(() => import('./pages/admin/ProductApproval'));

function LoadingFallback() {
  return (
    <div className="min-h-screen bg-[#FFFDF1] flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 rounded-full border-4 border-[#FFCE99] border-t-[#FF9644] animate-spin" />
        <p className="text-[#A07850] font-medium">Loading...</p>
      </div>
    </div>
  );
}

function App() {
  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#FFF8E7',
            color: '#562F00',
            border: '1px solid #F0E4C8',
            borderRadius: '12px',
          },
        }}
      />
      <Suspense fallback={<LoadingFallback />}>
        <Routes>
          {/* Customer Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/product/:slug" element={<ProductDetailPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/orders" element={<OrderHistoryPage />} />
          <Route path="/orders/:id" element={<OrderTrackingPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/category/:slug" element={<CategoryPage />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/profile" element={<ProfilePage />} />

          {/* Auth Routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<LoginPage />} />

          {/* Seller Routes */}
          <Route path="/seller" element={<SellerDashboard />} />
          <Route path="/seller/products" element={<ProductManagement />} />
          <Route path="/seller/orders" element={<OrderManagement />} />
          <Route path="/seller/analytics" element={<SellerDashboard />} />

          {/* Admin Routes */}
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/users" element={<UserManagement />} />
          <Route path="/admin/products" element={<ProductApproval />} />
          <Route path="/admin/sellers" element={<AdminDashboard />} />
          <Route path="/admin/reports" element={<AdminDashboard />} />

          {/* Catch all */}
          <Route path="*" element={<HomePage />} />
        </Routes>
      </Suspense>
    </>
  );
}

export default App;
