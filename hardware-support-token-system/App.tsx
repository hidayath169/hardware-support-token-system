
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import Header from './components/Header';
import { Role } from './types';

const PrivateRoute: React.FC<{ children: React.ReactElement }> = ({ children }) => {
  const { user } = useAuth();
  return user ? children : <Navigate to="/" />;
};

const AdminRoute: React.FC<{ children: React.ReactElement }> = ({ children }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/" />;
  if (user.role !== Role.ADMIN) return <Navigate to="/dashboard" />;
  return children;
};

const AppContent: React.FC = () => {
    const { user } = useAuth();
    return (
        <div className="min-h-screen text-gray-800 dark:text-gray-200">
            <Header />
            <main className="p-4 sm:p-6 lg:p-8">
                <Routes>
                    <Route path="/" element={user ? <Navigate to="/dashboard" /> : <LoginPage />} />
                    <Route
                        path="/dashboard"
                        element={
                            <PrivateRoute>
                                <DashboardPage />
                            </PrivateRoute>
                        }
                    />
                    <Route
                        path="/admin"
                        element={
                            <AdminRoute>
                                <DashboardPage />
                            </AdminRoute>
                        }
                    />
                </Routes>
            </main>
        </div>
    );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <HashRouter>
        <AppContent />
      </HashRouter>
    </AuthProvider>
  );
};

export default App;
