import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { Role } from '../types';
import type { Token, Hardware } from '../types';
import { MOCK_TOKENS, MOCK_USERS, MOCK_HARDWARE } from '../services/mockData';
import UserDashboard from './dashboards/UserDashboard';
import TechnicianDashboard from './dashboards/TechnicianDashboard';
import AdminDashboard from './dashboards/AdminDashboard';
import { IconSpinner } from '../components/IconComponents';

const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const [tokens, setTokens] = useState<Token[]>(() => {
    try {
      const stored = localStorage.getItem('hsts_tokens');
      if (stored) return JSON.parse(stored);
    } catch (e) {
      console.error('Error loading stored tokens:', e);
    }
    // Fallback and initialize in localStorage
    try {
      localStorage.setItem('hsts_tokens', JSON.stringify(MOCK_TOKENS));
    } catch {}
    return MOCK_TOKENS;
  });
  const [users] = useState(MOCK_USERS);
  const [hardware] = useState<Hardware[]>(MOCK_HARDWARE);
  const [loading, setLoading] = useState(true);

  // Simulate fetching data from localized storage safely
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      try {
        const stored = localStorage.getItem('hsts_tokens');
        if (stored) {
          setTokens(JSON.parse(stored));
        } else {
          setTokens(MOCK_TOKENS);
        }
      } catch (e) {
        setTokens(MOCK_TOKENS);
      }
      setLoading(false);
    }, 400);
    return () => clearTimeout(timer);
  }, [user]);

  const handleTokenUpdate = useCallback((updatedToken: Token) => {
    setTokens(prevTokens => {
      const next = prevTokens.map(t => t.id === updatedToken.id ? updatedToken : t);
      try {
        localStorage.setItem('hsts_tokens', JSON.stringify(next));
      } catch (e) {
        console.error(e);
      }
      return next;
    });
  }, []);

  const handleTokenCreate = useCallback((newToken: Token) => {
    setTokens(prevTokens => {
      const next = [newToken, ...prevTokens];
      try {
        localStorage.setItem('hsts_tokens', JSON.stringify(next));
      } catch (e) {
        console.error(e);
      }
      return next;
    });
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <IconSpinner className="animate-spin h-12 w-12 text-indigo-500" />
      </div>
    );
  }

  const renderDashboard = () => {
    if (!user) return null;

    switch (user.role) {
      case Role.USER:
        return <UserDashboard user={user} tokens={tokens.filter(t => t.userId === user.id)} onTokenCreate={handleTokenCreate} hardware={hardware} />;
      case Role.TECHNICIAN:
        return <TechnicianDashboard user={user} tokens={tokens.filter(t => t.assignedTo === user.id)} onTokenUpdate={handleTokenUpdate} />;
      case Role.ADMIN:
        return <AdminDashboard user={user} tokens={tokens} users={users} onTokenUpdate={handleTokenUpdate} />;
      default:
        return <div>Invalid user role.</div>;
    }
  };

  return <div>{renderDashboard()}</div>;
};

export default DashboardPage;