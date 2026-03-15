import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";

// Auth
import AuthPage from "./pages/auth/AuthPage";
import LandingPage from "./pages/LandingPage";

// User Pages
import UserDashboard from "./pages/dashboard/user/UserDashboard";
import BrowseAssets  from "./pages/dashboard/user/BrowseAssets";
import { MyRentals, PaymentHistory, UserProfile } from "./pages/dashboard/user/UserPages";
import TenantDashboard from "./pages/dashboard/tenant/TenantDashboard";
import MyRental from "./pages/dashboard/tenant/MyRental";
import TenantPayments from "./pages/dashboard/tenant/TenantPayments";
import BrowseMore from "./pages/dashboard/tenant/BrowseMore";
import { TenantSupport, TenantProfile } from "./pages/dashboard/tenant/TenantSupportProfile";
import OwnerDashboard from "./pages/dashboard/owner/OwnerDashboard";
import ManagerDashboard from "./pages/dashboard/manager/ManagerDashboard";
import ManagerRequests from "./pages/dashboard/manager/ManagerRequests";
import ManagerAssets from "./pages/dashboard/manager/ManagerAssets";
import ManagerTenants from "./pages/dashboard/manager/ManagerTenants";
import ManagerPayments from "./pages/dashboard/manager/ManagerPayments";
import ManagerSupport from "./pages/dashboard/manager/ManagerSupport";
import ManagerProfile from "./pages/dashboard/manager/ManagerProfile";

// Admin Pages
import AdminDashboard from "./pages/dashboard/admin/AdminDashboard";
import { ManageAssets, ManageTenants, ManageRentals, ManagePayments, Reports } from "./pages/dashboard/admin/AdminPages";

export default function App() {
  return (
    <Routes>
      {/* Default → Auth */}
      <Route path="/"            element={<LandingPage />} />
      <Route path="/auth"        element={<AuthPage initialTab="login" />} />
      <Route path="/login/user"  element={<AuthPage initialTab="login" />} />
      <Route path="/login/admin" element={<AuthPage initialTab="login" />} />
      <Route path="/signup"      element={<AuthPage initialTab="signup" />} />

      {/* ── USER ROUTES ── */}
      <Route path="/user/dashboard" element={<UserDashboard />} />
      <Route path="/user/assets"    element={<BrowseAssets />} />
      <Route path="/user/rentals"   element={<MyRentals />} />
      <Route path="/user/payments"  element={<PaymentHistory />} />
      <Route path="/user/profile"   element={<UserProfile />} />

      {/* ── TENANT ROUTES ── */}
      <Route path="/tenant/dashboard" element={<ProtectedRoute role="tenant"><TenantDashboard /></ProtectedRoute>} />
      <Route path="/tenant/rental" element={<ProtectedRoute role="tenant"><MyRental /></ProtectedRoute>} />
      <Route path="/tenant/rentals" element={<ProtectedRoute role="tenant"><MyRental /></ProtectedRoute>} />
      <Route path="/tenant/payments" element={<ProtectedRoute role="tenant"><TenantPayments /></ProtectedRoute>} />
      <Route path="/tenant/browse" element={<ProtectedRoute role="tenant"><BrowseMore /></ProtectedRoute>} />
      <Route path="/tenant/support" element={<ProtectedRoute role="tenant"><TenantSupport /></ProtectedRoute>} />
      <Route path="/tenant/profile" element={<ProtectedRoute role="tenant"><TenantProfile /></ProtectedRoute>} />

      {/* ── OWNER ROUTES ── */}
      <Route path="/owner/dashboard" element={<OwnerDashboard />} />
      <Route path="/owner/assets"    element={<OwnerDashboard />} />
      <Route path="/owner/tenants"   element={<OwnerDashboard />} />
      <Route path="/owner/rentals"   element={<OwnerDashboard />} />
      <Route path="/owner/payments"  element={<OwnerDashboard />} />
      <Route path="/owner/analytics" element={<OwnerDashboard />} />

      {/* ── ADMIN ROUTES ── */}
      <Route path="/admin/dashboard" element={<AdminDashboard />} />
      <Route path="/admin/assets"    element={<ManageAssets />} />
      <Route path="/admin/tenants"   element={<ManageTenants />} />
      <Route path="/admin/rentals"   element={<ManageRentals />} />
      <Route path="/admin/payments"  element={<ManagePayments />} />
      <Route path="/admin/reports"   element={<Reports />} />

      {/* ── MANAGER ROUTES ── */}
      <Route path="/manager/dashboard" element={<ProtectedRoute role="manager"><ManagerDashboard /></ProtectedRoute>} />
      <Route path="/manager/requests"  element={<ProtectedRoute role="manager"><ManagerRequests /></ProtectedRoute>} />
      <Route path="/manager/assets"    element={<ProtectedRoute role="manager"><ManagerAssets /></ProtectedRoute>} />
      <Route path="/manager/tenants"   element={<ProtectedRoute role="manager"><ManagerTenants /></ProtectedRoute>} />
      <Route path="/manager/payments"  element={<ProtectedRoute role="manager"><ManagerPayments /></ProtectedRoute>} />
      <Route path="/manager/support"   element={<ProtectedRoute role="manager"><ManagerSupport /></ProtectedRoute>} />
      <Route path="/manager/profile"   element={<ProtectedRoute role="manager"><ManagerProfile /></ProtectedRoute>} />

      {/* legacy manager links */}
      <Route path="/manager/properties"  element={<Navigate to="/manager/assets" replace />} />
      <Route path="/manager/rentals"     element={<Navigate to="/manager/requests" replace />} />
      <Route path="/manager/maintenance" element={<Navigate to="/manager/support" replace />} />
      <Route path="/manager/reports"     element={<Navigate to="/manager/dashboard" replace />} />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/auth" replace />} />
    </Routes>
  );
}
