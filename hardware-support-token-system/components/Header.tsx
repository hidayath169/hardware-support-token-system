import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Ticket, LogOut, Sun, Moon, Sparkles, Terminal, ShieldAlert } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [isDark, setIsDark] = useState(() => {
    try {
      const stored = localStorage.getItem('hsts_theme');
      if (stored) return stored === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch {
      return false;
    }
  });

  // Apply dark mode theme class perfectly
  useEffect(() => {
    try {
      const root = window.document.documentElement;
      if (isDark) {
        root.classList.add('dark');
        localStorage.setItem('hsts_theme', 'dark');
      } else {
        root.classList.remove('dark');
        localStorage.setItem('hsts_theme', 'light');
      }
    } catch (e) {
      console.error(e);
    }
  }, [isDark]);

  return (
    <header className="bg-white dark:bg-slate-950 border-b border-gray-100 dark:border-slate-800/80 sticky top-0 z-40 backdrop-blur-md bg-white/90 dark:bg-slate-950/90 shadow-sm transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Brand & Nav Wrapper */}
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-glow-indigo shadow-indigo-600/25">
                <Ticket className="h-5 w-5" />
              </div>
              <div>
                <div className="flex items-center space-x-1.5">
                  <span className="font-display font-bold text-lg text-slate-900 dark:text-white leading-none">
                    SmartDesk
                  </span>
                  <span className="px-1.5 py-0.5 rounded text-[9px] font-mono font-bold bg-indigo-50 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-900/50 uppercase leading-none">
                    HSTS
                  </span>
                </div>
                <p className="text-[10px] text-slate-400 dark:text-slate-500 font-mono tracking-wide leading-none mt-1">
                  HARDWARE TOKEN CONTROL
                </p>
              </div>
            </div>

            {user && user.role === 'admin' && (
              <nav className="hidden md:flex items-center space-x-1 bg-slate-50 dark:bg-slate-950 p-1 rounded-xl border border-slate-200 dark:border-slate-800">
                <Link 
                  to="/dashboard" 
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                    location.pathname === '/dashboard' 
                      ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-sm' 
                      : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
                  }`}
                >
                  Dashboard
                </Link>
                <Link 
                  to="/admin" 
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                    location.pathname === '/admin' 
                      ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-sm' 
                      : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
                  }`}
                >
                  Ops Control (/admin)
                </Link>
              </nav>
            )}
          </div>

          {/* User controls card & themes */}
          <div className="flex items-center space-x-4">
            
            {/* Dark Mode Toggle Button */}
            <button
              onClick={() => setIsDark(!isDark)}
              type="button"
              className="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900 focus:outline-none border border-transparent hover:border-slate-200/50 dark:hover:border-slate-800 transition-all duration-150"
              title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {isDark ? (
                <Sun className="h-4 w-4 text-amber-400" />
              ) : (
                <Moon className="h-4 w-4 text-slate-500" />
              )}
            </button>

            {user && (
              <div className="flex items-center space-x-3 pl-3 border-l border-slate-100 dark:border-slate-800">
                {/* Employee Info Block */}
                <div className="hidden sm:flex flex-col text-right">
                  <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                    {user.name}
                  </span>
                  <div className="flex items-center justify-end space-x-1 mt-0.5">
                    {user.role === 'admin' ? (
                      <Terminal className="h-3 w-3 text-purple-500" />
                    ) : user.role === 'technician' ? (
                      <Sparkles className="h-3 w-3 text-blue-500" />
                    ) : (
                      <ShieldAlert className="h-3 w-3 text-emerald-500" />
                    )}
                    <span className="text-[9px] font-mono leading-none tracking-wider text-slate-400 dark:text-slate-500 uppercase">
                      {user.role}
                    </span>
                  </div>
                </div>

                {/* Avatar container */}
                <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center font-display font-bold text-white text-xs shadow-sm">
                  {user.name.charAt(0)}
                </div>

                {/* Logout Button */}
                <button
                  onClick={logout}
                  className="p-2 rounded-xl text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 border border-transparent hover:border-red-200/20 dark:hover:border-red-900/10 focus:outline-none transition-all duration-150"
                  title="Logout Session"
                  aria-label="Logout"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </header>
  );
};

export default Header;
