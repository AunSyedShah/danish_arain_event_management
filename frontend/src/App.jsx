import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute, PublicRoute } from './components/ProtectedRoute';
import { Navigation } from './components/Navigation';
import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/Auth/LoginPage';
import { RegisterPage } from './pages/Auth/RegisterPage';
import { ExpoListPage } from './pages/Expo/ExpoListPage';
import { ExpoCreatePage } from './pages/Expo/ExpoCreatePage';
import { ExpoDetailPage } from './pages/Expo/ExpoDetailPage';
import { BoothManagementPage } from './pages/Booth/BoothManagementPage';
import { BoothAllocationPage } from './pages/Booth/BoothAllocationPage';
import { NotFoundPage, UnauthorizedPage } from './pages/ErrorPages';
import './App.css';

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="min-h-screen bg-base-100">
          <Navigation />
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<HomePage />} />
            <Route
              path="/login"
              element={
                <PublicRoute>
                  <LoginPage />
                </PublicRoute>
              }
            />
            <Route
              path="/register"
              element={
                <PublicRoute>
                  <RegisterPage />
                </PublicRoute>
              }
            />

            {/* Expo Routes */}
            <Route
              path="/expos"
              element={
                <ProtectedRoute>
                  <ExpoListPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/expos/create"
              element={
                <ProtectedRoute requiredRole="admin">
                  <ExpoCreatePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/expos/:id"
              element={
                <ProtectedRoute>
                  <ExpoDetailPage />
                </ProtectedRoute>
              }
            />

            {/* Booth Routes */}
            <Route
              path="/expos/:expoId/booths"
              element={
                <ProtectedRoute requiredRole="admin">
                  <BoothManagementPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/allocations"
              element={
                <ProtectedRoute requiredRole="admin">
                  <BoothAllocationPage />
                </ProtectedRoute>
              }
            />

            {/* Error Routes */}
            <Route path="/unauthorized" element={<UnauthorizedPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;