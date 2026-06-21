import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Role } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Ticket, 
  Mail, 
  Shield, 
  User, 
  Terminal, 
  Activity, 
  Wrench, 
  ArrowRight,
  Server,
  Lock,
  Cpu,
  RefreshCw,
  Lightbulb
} from 'lucide-react';

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('ramesh@company.com');
  const [role, setRole] = useState<Role>(Role.USER);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<Role>(Role.USER);
  const { login, loading } = useAuth();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const success = await login(email, role);
    if (!success) {
      setError('Invalid credentials for the selected role. Please try again.');
    }
  };

  const selectPreset = (presetEmail: string, presetRole: Role) => {
    setEmail(presetEmail);
    setRole(presetRole);
    setActiveTab(presetRole);
    setError('');
  };

  return (
    <div id="login-viewport" className="min-h-[calc(100vh-6rem)] grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800 shadow-[0_20px_50px_rgba(0,0,0,0.05)] bg-white dark:bg-slate-950">
      
      {/* LEFT SIDE: Immersive Interactive Operations Panel (Desktop only) */}
      <div className="hidden lg:flex lg:col-span-5 bg-slate-900 dark:bg-slate-950 p-8 flex-col justify-between text-white relative overflow-hidden border-r border-slate-800">
        {/* Subtle high-end glowing background grids */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30"></div>
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-indigo-500 rounded-full filter blur-[120px] opacity-20 pulse-indicator"></div>
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-purple-500 rounded-full filter blur-[120px] opacity-20"></div>

        {/* Branding & Subheading */}
        <div className="relative z-10 flex items-center space-x-3">
          <div className="p-2.5 bg-gradient-to-tr from-indigo-500 to-purple-600 rounded-xl shadow-glow-indigo">
            <Ticket className="h-6 w-6 text-white" />
          </div>
          <div>
            <h3 className="font-display font-semibold text-lg tracking-wide bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              HSTS Core Operations
            </h3>
            <p className="text-[10px] text-slate-400 font-mono tracking-widest uppercase">
              Secure Terminal Node
            </p>
          </div>
        </div>

        {/* Dynamic Diagnostics Simulator Card */}
        <div className="relative z-10 bg-slate-950/80 backdrop-blur-md border border-slate-800/80 rounded-xl p-5 space-y-4 shadow-2xl">
          <div className="flex items-center justify-between border-b border-slate-800/60 pb-3">
            <div className="flex items-center space-x-2">
              <Activity className="h-4 w-4 text-emerald-400 animate-pulse" />
              <span className="text-xs font-mono font-medium text-slate-300">SYSTEM DIAGNOSTICS</span>
            </div>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 uppercase tracking-widest">
              Live
            </span>
          </div>

          <div className="space-y-3 font-mono text-xs">
            <div className="flex justify-between items-center bg-slate-900/50 p-2 rounded border border-slate-800/40">
              <span className="text-slate-400">Database Connection</span>
              <span className="text-emerald-400 flex items-center gap-1.5 font-bold">
                <span className="h-2 w-2 rounded-full bg-emerald-500 inline-block pulse-indicator"></span>
                ACTIVE
              </span>
            </div>
            <div className="flex justify-between items-center bg-slate-900/50 p-2 rounded border border-slate-800/40">
              <span className="text-slate-400">Gemini-3.5 Analysis Engine</span>
              <span className="text-purple-400 flex items-center gap-1.5 font-bold">
                <span className="h-2 w-2 rounded-full bg-purple-500 inline-block"></span>
                STANDBY
              </span>
            </div>
            <div className="flex justify-between items-center bg-slate-900/50 p-2 rounded border border-slate-800/40">
              <span className="text-slate-400">Hardware Allocation Map</span>
              <span className="text-indigo-400 font-bold">100% ASSIGNED</span>
            </div>
          </div>

          {/* Interactive Logs Shell Simulation */}
          <div className="pt-2">
            <p className="text-[10px] font-mono text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1">
              <Terminal className="h-3 w-3" /> Recent Kernel Requests
            </p>
            <div className="bg-slate-950 border border-slate-800 p-3 rounded-lg font-mono text-[11px] text-slate-300 leading-relaxed max-h-[140px] overflow-y-auto space-y-1.5">
              <p className="text-slate-500">[19:40:02] <span className="text-indigo-400">SYS_AUTH</span> node ready for client TLS protocol.</p>
              <p className="text-slate-500">[19:40:03] <span className="text-emerald-400">TOKEN_DB</span> initialized: 5 priority records synced.</p>
              <p className="text-slate-500">[19:40:04] <span className="text-purple-400">GEMINI_MOCK</span> loaded model: gemini-3.5-flash-preview.</p>
              <p className="text-slate-500">[19:40:04] <span className="text-slate-200">CLIENT</span> ready to dispatch. Select preset role to inspect.</p>
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="relative z-10 text-[11px] text-slate-500 font-mono flex items-center justify-between">
          <span>HSTS PROTOCOL v2.4.0</span>
          <span>© 19:40:04 COMPANY CO.</span>
        </div>
      </div>

      {/* RIGHT SIDE: Visual Enterprise Auth Portal */}
      <div id="auth-portal" className="col-span-1 lg:col-span-7 flex flex-col justify-center items-center p-6 sm:p-12 lg:p-16 bg-slate-50/50 dark:bg-slate-900/20">
        <div className="w-full max-w-md space-y-8">
          
          {/* Form Header */}
          <div className="text-center sm:text-left space-y-2">
            <div className="flex justify-center sm:justify-start items-center space-x-2 text-indigo-600 dark:text-indigo-400 font-display font-semibold tracking-wider text-sm uppercase">
              <Cpu className="h-4 w-4 animate-spin-slow text-indigo-500" />
              <span>Enterprise Support Hub</span>
            </div>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-slate-900 dark:text-white leading-tight">
              Sign in to Hardware Desk
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm">
              Manage enterprise repair tokens, monitor diagnostic status, and run Google AI issue triage.
            </p>
          </div>

          {/* Quick Preset Selector Cards - Real design, no simple text buttons */}
          <div className="space-y-3">
            <span className="text-xs font-mono font-semibold tracking-widest text-slate-400 dark:text-slate-500 uppercase block">
              Quick Role presets / sandbox portals
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { name: 'Ramesh Kumar', desc: 'Standard User', email: 'ramesh@company.com', role: Role.USER, icon: User, color: 'border-emerald-200 bg-emerald-50/30 text-emerald-800 hover:bg-emerald-50 dark:border-emerald-950 dark:bg-emerald-950/20 dark:text-emerald-400' },
                { name: 'Akhil Raj', desc: 'Technician', email: 'akhil@company.com', role: Role.TECHNICIAN, icon: Wrench, color: 'border-blue-200 bg-blue-50/30 text-blue-800 hover:bg-blue-50 dark:border-blue-950 dark:bg-blue-950/20 dark:text-blue-400' },
                { name: 'System Admin', desc: 'Control Admin', email: 'admin@smarthdesk.com', role: Role.ADMIN, icon: Shield, color: 'border-purple-200 bg-purple-50/30 text-purple-800 hover:bg-purple-50 dark:border-purple-950 dark:bg-purple-950/20 dark:text-purple-400' },
              ].map((p) => {
                const isSelected = email === p.email && role === p.role;
                const PresetIcon = p.icon;
                return (
                  <button
                    key={p.role}
                    type="button"
                    onClick={() => selectPreset(p.email, p.role)}
                    className={`text-left p-3.5 rounded-xl border transition-all duration-200 relative flex flex-col justify-between ${p.color} ${
                      isSelected
                        ? 'ring-2 ring-indigo-500 ring-offset-2 dark:ring-offset-slate-900 shadow-md scale-[1.02] border-indigo-300 dark:border-indigo-800'
                        : 'opacity-70 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full mb-1">
                      <div className="p-1 rounded-lg bg-white/60 dark:bg-slate-900/60">
                        <PresetIcon className="h-4 w-4" />
                      </div>
                      {isSelected && (
                        <div className="h-2 w-2 rounded-full bg-indigo-500 pulse-indicator" />
                      )}
                    </div>
                    <div>
                      <p className="font-semibold text-xs truncate leading-none mb-1">{p.name}</p>
                      <p className="text-[10px] text-slate-500 truncate leading-none uppercase tracking-wider">{p.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Form */}
          <form id="auth-form" onSubmit={handleLogin} className="space-y-5 bg-white dark:bg-slate-950 rounded-2xl p-6 sm:p-8 border border-slate-100 dark:border-slate-800 shadow-xl">
            
            <AnimatePresence mode="wait">
              {error && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="bg-red-50 border border-red-200/60 text-red-700 dark:bg-red-950/20 dark:border-red-900/40 dark:text-red-400 px-4 py-3 rounded-xl text-xs font-medium text-center flex items-center justify-center gap-2"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-red-500 inline-block"></span>
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-4">
              {/* Role Select in Login (Matches preset trigger) */}
              <div>
                <label className="block text-slate-700 dark:text-slate-300 text-xs font-mono font-bold uppercase tracking-wider mb-1.5" htmlFor="role">
                  Security Privilege Status
                </label>
                <div className="relative">
                  <select
                    id="role"
                    value={role}
                    onChange={(e) => {
                      setRole(e.target.value as Role);
                      // Clear standard preset preset connection in UI if custom changes
                      setError('');
                    }}
                    className="w-full appearance-none px-4 py-3 rounded-xl text-sm font-medium bg-slate-50 hover:bg-slate-100/70 border border-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800/80 dark:border-slate-800 text-slate-800 dark:text-white leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500/80 transition-all duration-150"
                  >
                    <option value={Role.USER}>Standard User Portal Privilege</option>
                    <option value={Role.TECHNICIAN}>Diagnostics Technician Privilege</option>
                    <option value={Role.ADMIN}>Full System Administrator Console</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-400 dark:text-slate-500">
                    <Shield className="h-4 w-4" />
                  </div>
                </div>
              </div>

              {/* Email Address */}
              <div>
                <label className="block text-slate-700 dark:text-slate-300 text-xs font-mono font-bold uppercase tracking-wider mb-1.5" htmlFor="email">
                  Employee Identity Verification
                </label>
                <div className="relative">
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setError('');
                    }}
                    required
                    className="w-full px-4 py-3 pl-10 rounded-xl text-sm bg-slate-50 hover:bg-slate-100/70 border border-slate-200 dark:bg-slate-900 dark:border-slate-800 text-slate-800 dark:text-white leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500/80 transition-all duration-150"
                    placeholder="name@company.com"
                  />
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400 dark:text-slate-500">
                    <Mail className="h-4 w-4" />
                  </div>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-display font-semibold rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900 shadow-md hover:shadow-lg transition-all duration-150 disabled:from-indigo-400 disabled:to-purple-400 flex items-center justify-center space-x-2"
            >
              {loading ? (
                <>
                  <RefreshCw className="animate-spin h-4 w-4 text-white" />
                  <span className="font-mono text-xs tracking-widest uppercase">Authorizing Node...</span>
                </>
              ) : (
                <>
                  <span>Establish Secure Connection</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          {/* Quick troubleshooting tips */}
          <div className="flex items-start bg-slate-50 dark:bg-slate-900/40 p-4 rounded-xl border border-slate-100 dark:border-slate-800">
            <Lightbulb className="h-5 w-5 text-amber-500 shrink-0 mt-0.5 mr-3" />
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              <strong className="text-slate-800 dark:text-slate-200">Tip for testing:</strong> Click any preset above to instantly configure custom parameters for standard User status, Support Desk Operator, or Enterprise Admin privilege, then connect.
            </p>
          </div>
          
        </div>
      </div>

    </div>
  );
};

export default LoginPage;
