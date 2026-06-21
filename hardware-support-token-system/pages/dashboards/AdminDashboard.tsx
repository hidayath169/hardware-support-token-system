import React, { useState, useMemo } from 'react';
import { Status, Role, Priority } from '@/types';
import type { User, Token, Log } from '@/types';
import { 
  PieChart, 
  Pie, 
  Cell, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import {
  ShieldAlert,
  Clock,
  Wrench,
  CheckCircle2,
  TrendingUp,
  UserCheck,
  Users,
  Terminal,
  Activity,
  Layers,
  FileText,
  X,
  Plus,
  Briefcase,
  AlertTriangle,
  ChevronRight
} from 'lucide-react';

interface AdminDashboardProps {
  user: User;
  tokens: Token[];
  users: User[];
  onTokenUpdate: (token: Token) => void;
}

const COLORS = {
  [Status.PENDING]: '#FBBF24', // Amber
  [Status.IN_PROGRESS]: '#3B82F6', // Blue
  [Status.RESOLVED]: '#10B981', // Emerald
  [Status.CLOSED]: '#6B7280', // Gray
};

const AssignTechnicianModal: React.FC<{
  token: Token;
  technicians: User[];
  activeTechLoads: Record<string, number>;
  onClose: () => void;
  onUpdate: (token: Token) => void;
  user: User;
}> = ({ token, technicians, activeTechLoads, onClose, onUpdate, user }) => {
  const [assignedTo, setAssignedTo] = useState(token.assignedTo || '');

  const handleAssign = () => {
    const technician = technicians.find(t => t.id === assignedTo);
    const logNote = `Assigned to technician: ${technician ? technician.name : 'Unassigned'}.`;
    const newLog: Log = {
      id: `log-${Date.now()}`,
      technicianNote: logNote,
      timestamp: new Date().toISOString(),
      updatedBy: user.name,
    };
    const updatedToken: Token = {
      ...token,
      assignedTo: technician?.id,
      assignedTechnicianName: technician?.name,
      logs: [...token.logs, newLog],
      updatedAt: new Date().toISOString()
    };
    onUpdate(updatedToken);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 dark:bg-black/80 backdrop-blur-sm flex justify-center items-center z-50 p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl p-6 w-full max-w-md border border-gray-100 dark:border-slate-800"
      >
        <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3.5 mb-4">
          <div className="flex items-center space-x-2">
            <UserCheck className="text-indigo-600 h-5 w-5" />
            <h2 className="text-lg font-bold font-display text-slate-900 dark:text-white">Route Maintenance Dispatch</h2>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-4">
          <div className="bg-slate-50 dark:bg-slate-950 p-3.5 rounded-xl text-xs space-y-1.5 border border-slate-100 dark:border-slate-850">
            <p className="font-mono text-[10px] text-slate-400 uppercase font-bold">Ticket Registry Details</p>
            <p className="font-bold text-slate-800 dark:text-white">{token.tokenId}: {token.issueTitle}</p>
            <p className="text-slate-500 font-sans">{token.deviceType} • {token.department} Dept</p>
          </div>

          <div>
            <label htmlFor="assign-tech" className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-1.5">
              Select Operator Assignment
            </label>
            <select 
              id="assign-tech"
              value={assignedTo} 
              onChange={e => setAssignedTo(e.target.value)}
              className="mt-1 block w-full px-4 py-3 bg-slate-50 hover:bg-slate-100/50 dark:bg-slate-950 dark:hover:bg-slate-900/50 border border-slate-205 dark:border-slate-800 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
            >
              <option value="">Unassigned (Keep in Backlog Queue)</option>
              {technicians.map(tech => {
                const load = activeTechLoads[tech.id] || 0;
                return (
                  <option key={tech.id} value={tech.id}>
                    {tech.name} — ({load} active {load === 1 ? 'repair' : 'repairs'} assigned)
                  </option>
                );
              })}
            </select>
          </div>
        </div>

        <div className="mt-6 flex justify-end space-x-3.5">
          <button 
            onClick={onClose} 
            className="px-4 py-2.5 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300"
          >
            Cancel
          </button>
          <button 
            onClick={handleAssign} 
            className="px-5 py-2.5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl shadow-md shadow-indigo-600/10 transition-colors cursor-pointer"
          >
            Deploy Operator Assignment
          </button>
        </div>
      </motion.div>
    </div>
  );
};

const BentoCard: React.FC<{ 
  title: string; 
  value: string | number; 
  icon: React.ReactNode; 
  color: string; 
  desc: string; 
}> = ({ title, value, icon, color, desc }) => (
  <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 shadow-premium rounded-2xl p-5 flex flex-col justify-between space-y-4">
    <div className="flex items-center justify-between">
      <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">{title}</span>
      <div className={`p-2.5 rounded-xl ${color}`}>
        {icon}
      </div>
    </div>
    <div>
      <h3 className="text-3xl font-extrabold font-display text-slate-900 dark:text-white leading-none">{value}</h3>
      <p className="text-[11px] text-slate-400 mt-1.5">{desc}</p>
    </div>
  </div>
);

const AdminDashboard: React.FC<AdminDashboardProps> = ({ user, tokens, users, onTokenUpdate }) => {
  const [selectedToken, setSelectedToken] = useState<Token | null>(null);

  const technicians = useMemo(() => users.filter(u => u.role === Role.TECHNICIAN), [users]);

  // Live technician caseload calculations
  const activeTechLoads = useMemo(() => {
    return tokens.reduce((acc, token) => {
      if (token.assignedTo && (token.status === Status.PENDING || token.status === Status.IN_PROGRESS)) {
        acc[token.assignedTo] = (acc[token.assignedTo] || 0) + 1;
      }
      return acc;
    }, {} as Record<string, number>);
  }, [tokens]);

  const analytics = useMemo(() => {
    const statusCounts = tokens.reduce((acc, token) => {
      acc[token.status] = (acc[token.status] || 0) + 1;
      return acc;
    }, {} as Record<Status, number>);

    const priorityCounts = tokens.reduce((acc, token) => {
      acc[token.priority] = (acc[token.priority] || 0) + 1;
      return acc;
    }, {} as Record<Priority, number>);

    const total = tokens.length;
    const pendingCount = statusCounts[Status.PENDING] || 0;
    const inProgressCount = statusCounts[Status.IN_PROGRESS] || 0;
    const activeTasks = pendingCount + inProgressCount;
    
    // SLA Percentage formula: proportion of tickets not in overflow PENDING state 
    const slaRate = total > 0 ? Math.round(((total - pendingCount) / total) * 100) : 100;

    const pieChartData = Object.entries(statusCounts)
      .map(([name, value]) => ({ name, value: value as number }))
      .filter(item => item.value > 0);

    const barChartData = [
      { name: 'Low', count: priorityCounts[Priority.LOW] || 0 },
      { name: 'Medium', count: priorityCounts[Priority.MEDIUM] || 0 },
      { name: 'High', count: priorityCounts[Priority.HIGH] || 0 },
    ];

    return {
      total,
      pending: pendingCount,
      inProgress: inProgressCount,
      resolved: (statusCounts[Status.RESOLVED] || 0) + (statusCounts[Status.CLOSED] || 0),
      activeTasks,
      slaRate,
      pieChartData,
      barChartData
    };
  }, [tokens]);
  
  const getStatusColor = (status: Status) => {
    switch (status) {
      case Status.PENDING: return 'bg-amber-50 text-amber-700 border-amber-200/50 dark:bg-amber-950/20 dark:text-amber-400 dark:border-amber-900/30';
      case Status.IN_PROGRESS: return 'bg-blue-50 text-blue-700 border-blue-200/50 dark:bg-blue-950/20 dark:text-blue-400 dark:border-blue-900/30';
      case Status.RESOLVED: return 'bg-green-50 text-green-700 border-green-200/50 dark:bg-green-950/20 dark:text-green-400 dark:border-green-900/30';
      case Status.CLOSED: return 'bg-slate-50 text-slate-600 border-slate-200/50 dark:bg-slate-900 dark:text-slate-400 dark:border-slate-800';
      default: return 'bg-slate-50 text-slate-600';
    }
  };

  return (
    <div className="space-y-8 font-sans max-w-7xl mx-auto pb-10">
      
      {/* Title panel */}
      <div className="border-b border-gray-100 dark:border-slate-800 pb-4">
        <span className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest block mb-1">
          Operations Control Room
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 dark:text-white tracking-tight">
          Admin Control Hub
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Supervise global hardware tickets, review technician caseload distributions, and dispatch maintenance queues.
        </p>
      </div>

      {/* Bento Stats Panels */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <BentoCard title="Global Tickets" value={analytics.total} icon={<FileText className="h-5 w-5 text-white" />} color="bg-indigo-600 shadow-glow-indigo shadow-indigo-600/20" desc="Absolute raised ticket sessions" />
        <BentoCard title="Backlog Queue" value={analytics.pending} icon={<Clock className="h-5 w-5 text-white" />} color="bg-amber-500 shadow-glow-amber shadow-amber-500/20" desc="Unresolved pending operator actions" />
        <BentoCard title="Active In Repair" value={analytics.inProgress} icon={<Wrench className="h-5 w-5 text-white" />} color="bg-blue-500 shadow-glow-blue shadow-blue-500/20" desc="Currently undergoing diagnostics" />
        <BentoCard title="SLA Compliance" value={`${analytics.slaRate}%`} icon={<TrendingUp className="h-5 w-5 text-white" />} color="bg-emerald-500 shadow-glow-emerald shadow-emerald-500/20" desc="Tickets dispatched within SLA" />
      </div>

      {/* Visual Analytics Charts Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Pie Status Card */}
        <div className="lg:col-span-6 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-6 rounded-2xl shadow-premium">
          <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-4 inline-flex items-center gap-1.5">
            <Activity className="h-4 w-4 text-slate-400" />
            Ticket Status Distribution
          </h3>
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie 
                  data={analytics.pieChartData} 
                  dataKey="value" 
                  nameKey="name" 
                  cx="50%" 
                  cy="50%" 
                  innerRadius={50}
                  outerRadius={75} 
                  paddingAngle={5}
                  label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                >
                  {analytics.pieChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[entry.name as Status]} className="focus:outline-none" />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff', fontSize: '12px' }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', fontWeight: 'bold' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Priority Bar Card */}
        <div className="lg:col-span-6 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-6 rounded-2xl shadow-premium">
          <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-4 inline-flex items-center gap-1.5">
            <Layers className="h-4 w-4 text-slate-400" />
            Urgency Priority Levels Map
          </h3>
          <div className="h-60 pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics.barChartData} barSize={25}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" className="dark:hidden" />
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" className="hidden dark:block" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} allowDecimals={false} />
                <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ background: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff', fontSize: '12px' }} />
                <Bar dataKey="count" fill="#4f46e5" radius={[6, 6, 0, 0]} name="Volume" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* TECHNICIAN WORKLOAD ALLOCATION PANEL */}
      <div className="space-y-3">
        <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
          Operator Workforce Allocations
        </h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {technicians.map((tech) => {
            const caseload = activeTechLoads[tech.id] || 0;
            // Percent cap for caseload load meters (e.g. max load = 5 repairs)
            const percentLoad = Math.min((caseload / 4) * 100, 100);
            
            return (
              <div key={tech.id} className="bg-white dark:bg-slate-900 shadow-premium border border-slate-100 dark:border-slate-850 p-5 rounded-2xl flex flex-col justify-between space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="h-9 w-9 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center font-display font-black text-white text-xs">
                      {tech.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white text-sm">{tech.name}</p>
                      <p className="text-[10px] text-slate-400 font-mono">{tech.email}</p>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <span className="text-xs font-mono font-extrabold text-slate-800 dark:text-slate-350">{caseload} Active</span>
                    <p className="text-[9px] uppercase tracking-wider font-bold text-slate-400 mt-0.5">Tasks Allocated</p>
                  </div>
                </div>

                {/* Caseload Bar */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[10px] font-mono text-slate-400 font-semibold">
                    <span>Caseload Load Factor</span>
                    <span className={caseload > 2 ? 'text-amber-500' : 'text-emerald-500'}>
                      {caseload === 0 ? 'Vacant' : caseload > 2 ? 'Busy' : 'Available'}
                    </span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className={`h-full transition-all duration-300 rounded-full ${
                        caseload === 0 ? 'bg-slate-205' :
                        caseload > 2 ? 'bg-amber-500' : 'bg-emerald-500'
                      }`} 
                      style={{ width: `${percentLoad}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* USER PRIVILEGES SHEET TABLE */}
      <div className="space-y-3">
        <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
          Identity Registry & Accounts Log
        </h3>
        <div className="bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-2xl overflow-hidden shadow-premium">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-100 dark:divide-slate-800">
              <thead className="bg-slate-50/70 dark:bg-slate-900/40 text-slate-450 dark:text-slate-350 select-none">
                <tr>
                  <th scope="col" className="px-6 py-4 text-left text-[11px] font-mono font-bold uppercase tracking-wider">Employee Name</th>
                  <th scope="col" className="px-6 py-4 text-left text-[11px] font-mono font-bold uppercase tracking-wider">Internal Email</th>
                  <th scope="col" className="px-6 py-4 text-left text-[11px] font-mono font-bold uppercase tracking-wider">Security Privilege Role</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 font-sans text-xs text-slate-650 dark:text-slate-400">
                {users.map(u => (
                  <tr key={u.id}>
                    <td className="px-6 py-4 whitespace-nowrap font-semibold text-slate-900 dark:text-white flex items-center space-x-2.5">
                      <div className="h-7 w-7 rounded-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center font-bold text-slate-600 dark:text-slate-400 font-display text-[10px]">
                        {u.name.charAt(0)}
                      </div>
                      <span>{u.name}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap font-mono">{u.email}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`capitalize px-2.5 py-0.5 inline-flex text-[10px] leading-5 font-bold rounded-lg border ${
                        u.role === Role.ADMIN ? 'bg-purple-50 border-purple-100 text-purple-700 dark:bg-purple-950/20 dark:text-purple-400 dark:border-purple-900/30' :
                        u.role === Role.TECHNICIAN ? 'bg-blue-50 border-blue-100 text-blue-700 dark:bg-blue-950/20 dark:text-blue-400 dark:border-blue-900/30' :
                        'bg-slate-150 text-slate-600 border-slate-200 dark:bg-slate-900 dark:text-slate-400 dark:border-slate-800'
                      }`}>
                        {u.role}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ALL support tokens catalog table */}
      <div className="space-y-3">
        <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
          Support queue dispatch board
        </h3>
        
        <div className="bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-850 rounded-2xl overflow-hidden shadow-premium">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-100 dark:divide-slate-800">
              <thead className="bg-slate-50/70 dark:bg-slate-900/40 text-slate-450 dark:text-slate-350 select-none">
                <tr>
                  <th scope="col" className="px-6 py-4.5 text-left text-[11px] font-mono font-bold uppercase tracking-wider">Token ID</th>
                  <th scope="col" className="px-6 py-4.5 text-left text-[11px] font-mono font-bold uppercase tracking-wider">Issue Description</th>
                  <th scope="col" className="px-6 py-4.5 text-left text-[11px] font-mono font-bold uppercase tracking-wider">Internal Asset</th>
                  <th scope="col" className="px-6 py-4.5 text-left text-[11px] font-mono font-bold uppercase tracking-wider">Status</th>
                  <th scope="col" className="px-6 py-4.5 text-left text-[11px] font-mono font-bold uppercase tracking-wider">Employee</th>
                  <th scope="col" className="px-6 py-4.5 text-left text-[11px] font-mono font-bold uppercase tracking-wider">Assigned Tech</th>
                  <th scope="col" className="relative px-6 py-4.5 font-mono text-center text-[10px] font-bold uppercase tracking-wider">Dispatch</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-sans text-xs text-slate-755 dark:text-slate-350">
                {tokens.map(token => (
                  <tr key={token.id} className="hover:bg-slate-50/40 dark:hover:bg-slate-905/20 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap font-mono font-bold text-slate-900 dark:text-white">
                      {token.tokenId}
                    </td>
                    <td className="px-6 py-4 max-w-sm">
                      <div className="font-semibold text-slate-800 dark:text-slate-200 truncate">{token.issueTitle}</div>
                      <div className="text-slate-400 dark:text-slate-500 truncate mt-0.5">{token.description}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="font-semibold">{token.deviceType}</span>
                      <span className="text-slate-400 font-mono text-[9px] block mt-0.5">{token.hardwareDeviceId || 'N/A'}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-0.5 text-[10px] font-bold rounded-lg border ${getStatusColor(token.status)}`}>
                        {token.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="font-semibold text-slate-850 dark:text-slate-200">{token.userName}</div>
                      <div className="text-[10px] text-slate-400 font-mono uppercase mt-0.5">{token.department}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap font-medium text-slate-700 dark:text-slate-300">
                      {token.assignedTechnicianName ? (
                        <span className="font-bold inline-flex items-center gap-1">
                          <Wrench className="h-3 w-3 text-indigo-500" />
                          {token.assignedTechnicianName}
                        </span>
                      ) : (
                        <span className="text-amber-500 font-bold inline-flex items-center gap-0.5">
                          <AlertTriangle className="h-3.5 w-3.5" />
                          Unassigned
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center font-medium">
                      <button 
                        onClick={() => setSelectedToken(token)} 
                        className="px-3.5 py-1.5 rounded-lg border border-indigo-200 hover:border-indigo-500 dark:border-indigo-900 bg-white hover:bg-indigo-50 dark:bg-slate-950 dark:hover:bg-indigo-950/20 text-[11px] font-bold text-indigo-600 dark:text-indigo-400 cursor-pointer transition-colors"
                      >
                        Dispatch
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selectedToken && (
          <AssignTechnicianModal 
            token={selectedToken} 
            technicians={technicians} 
            activeTechLoads={activeTechLoads}
            onClose={() => setSelectedToken(null)} 
            onUpdate={onTokenUpdate} 
            user={user} 
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminDashboard;
