import React, { useState } from 'react';
import { Status, Priority } from '@/types';
import type { User, Token, Log } from '@/types';
import { motion, AnimatePresence } from 'motion/react';
import {
  Wrench,
  CheckCircle2,
  Clock,
  Sparkles,
  ChevronRight,
  AlertCircle,
  CornerDownRight,
  MessageSquare,
  Activity,
  Layers,
  Check,
  Bookmark,
  Send,
  HelpCircle,
  FileText
} from 'lucide-react';

interface TechnicianDashboardProps {
  user: User;
  tokens: Token[];
  onTokenUpdate: (token: Token) => void;
}

const TechnicianDashboard: React.FC<TechnicianDashboardProps> = ({ user, tokens, onTokenUpdate }) => {
  const [selectedToken, setSelectedToken] = useState<Token | null>(tokens[0] || null);
  const [status, setStatus] = useState<Status>(tokens[0]?.status || Status.PENDING);
  const [note, setNote] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);
  
  // Local state to track checked indices of diagnostic list
  const [completedChecks, setCompletedChecks] = useState<Record<string, Record<number, boolean>>>({});

  const handleSelectToken = (token: Token) => {
    setSelectedToken(token);
    setStatus(token.status);
    setNote('');
  };

  const toggleCheck = (tokenId: string, idx: number) => {
    setCompletedChecks(prev => ({
      ...prev,
      [tokenId]: {
        ...(prev[tokenId] || {}),
        [idx]: !(prev[tokenId]?.[idx])
      }
    }));
  };

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedToken) return;

    setIsUpdating(true);
    
    const newLog: Log = {
      id: `log-${Date.now()}`,
      technicianNote: note || `Status updated to ${status}.`,
      timestamp: new Date().toISOString(),
      updatedBy: user.name,
    };

    const updatedToken: Token = {
      ...selectedToken,
      status,
      logs: [...selectedToken.logs, newLog],
      updatedAt: new Date().toISOString(),
    };

    setTimeout(() => { // Simulate API call and state sync
      onTokenUpdate(updatedToken);
      setSelectedToken(updatedToken);
      setIsUpdating(false);
      setNote('');
    }, 500);
  };

  const injectQuickNote = (preset: string) => {
    setNote(prev => prev ? `${prev} ${preset}` : preset);
  };

  const getStatusBadge = (st: Status) => {
    switch (st) {
      case Status.PENDING: return 'bg-amber-50 text-amber-700 border-amber-200/50 dark:bg-amber-950/25 dark:text-amber-400 dark:border-amber-900/30';
      case Status.IN_PROGRESS: return 'bg-blue-50 text-blue-700 border-blue-200/50 dark:bg-blue-950/25 dark:text-blue-400 dark:border-blue-900/30';
      case Status.RESOLVED: return 'bg-green-50 text-green-700 border-green-200/50 dark:bg-green-950/25 dark:text-green-400 dark:border-green-900/30';
      case Status.CLOSED: return 'bg-slate-50 text-slate-600 border-slate-250 dark:bg-slate-900 dark:text-slate-400 dark:border-slate-800';
      default: return 'bg-slate-50 text-slate-650';
    }
  };

  // Organize high to low priority orders
  const sortedTokens = [...tokens].sort((a,b) => {
    const priorityWeight = { [Priority.HIGH]: 3, [Priority.MEDIUM]: 2, [Priority.LOW]: 1 };
    return priorityWeight[b.priority] - priorityWeight[a.priority];
  });

  const diagnosticPresets = [
    "Verified master power line and primary adapter volt levels.",
    "Performed physical breakdown, cleaned heavy corporate dust accumulation.",
    "Installed updated local firmware drivers and completed hardware diagnostics.",
    "Completed complete thermal compound paste replacement on processor core.",
    "Reseated underlying interface connectors and ran test routines."
  ];

  return (
    <div className="space-y-6 font-sans max-w-7xl mx-auto pb-10">
      
      {/* Upper header */}
      <div className="border-b border-gray-100 dark:border-slate-800 pb-4">
        <span className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest block mb-1">
          Diagnostics Workshop Terminal
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 dark:text-white tracking-tight">
          Operator Workstation
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Troubleshoot corporate hardware tickets, run interactive checklists, and record maintenance logs.
        </p>
      </div>

      {tokens.length === 0 ? (
        <div className="bg-white dark:bg-slate-950 border border-gray-100 dark:border-slate-850 p-12 text-center rounded-2xl shadow-premium">
          <Wrench className="h-12 w-12 text-slate-350 dark:text-slate-700 mx-auto mb-4" />
          <h3 className="font-display font-bold text-lg text-slate-850 dark:text-slate-200">No active ticket assignments</h3>
          <p className="text-sm text-slate-450 dark:text-slate-500 max-w-md mx-auto mt-1">
            Excellent! All of your assigned hardware repairs have been closed. Await routing by the division admin.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* LEFT COLUMN: Linear-style Navigation Queue Card */}
          <div className="lg:col-span-4 bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-850 rounded-2xl overflow-hidden shadow-premium h-[calc(100vh-14rem)] min-h-[500px] flex flex-col">
            <div className="p-4 border-b border-slate-100 dark:border-slate-900 bg-slate-50/50 dark:bg-slate-900/20">
              <span className="text-[10px] font-mono tracking-widest uppercase font-bold text-slate-400 dark:text-slate-500">
                Ticket Assignment Inbox ({tokens.length})
              </span>
            </div>

            <div className="flex-1 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-900">
              {sortedTokens.map((tk) => {
                const isSelected = selectedToken?.id === tk.id;
                return (
                  <button
                    key={tk.id}
                    onClick={() => handleSelectToken(tk)}
                    className={`w-full p-4.5 text-left border-l-4 transition-all duration-150 relative cursor-pointer flex flex-col ${
                      isSelected
                        ? 'border-indigo-650 bg-indigo-50/15 dark:bg-slate-900/40 text-indigo-750 dark:text-indigo-400 font-semibold'
                        : 'border-transparent text-slate-700 dark:text-slate-300 hover:bg-slate-50/50 dark:hover:bg-slate-900/10'
                    }`}
                  >
                    <div className="flex justify-between items-start gap-2 mb-1.5 w-full">
                      <span className="font-mono text-[10px] font-bold text-slate-400">
                        {tk.tokenId}
                      </span>
                      <span className={`px-1.5 py-0.5 text-[9px] font-mono font-bold rounded capitalize ${
                        tk.priority === Priority.HIGH ? 'bg-red-50 text-red-600 dark:bg-red-950/20 dark:text-red-400' :
                        tk.priority === Priority.MEDIUM ? 'bg-blue-50 text-blue-600 dark:bg-blue-950/25 dark:text-blue-400' :
                        'bg-slate-100 text-slate-600'
                      }`}>
                        {tk.priority}
                      </span>
                    </div>
                    
                    <h4 className="font-bold text-slate-900 dark:text-slate-100 text-xs truncate w-full">
                      {tk.issueTitle}
                    </h4>
                    
                    <p className="text-[11px] text-slate-400 dark:text-slate-500 truncate mt-0.5 w-full">
                      Dept: {tk.department} • Assigned to Ramesh
                    </p>

                    <div className="flex items-center justify-between mt-3">
                      <span className="text-[10px] font-mono text-slate-400">
                        Updated {new Date(tk.updatedAt).toLocaleDateString()}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-semibold border ${getStatusBadge(tk.status)}`}>
                        {tk.status}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT COLUMN: Active Repair Action Hub (Full Console details) */}
          <div className="lg:col-span-8 space-y-6">
            <AnimatePresence mode="wait">
              {selectedToken && (
                <motion.div
                  key={selectedToken.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-850 rounded-2xl shadow-premium overflow-hidden border-t-2 border-t-indigo-600"
                >
                  
                  {/* Active Header card details */}
                  <div className="p-6 border-b border-slate-100 dark:border-slate-900 bg-slate-50/30 dark:bg-slate-900/10">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-mono text-xs font-bold text-slate-400 dark:text-slate-500">
                            Assignment Tag: {selectedToken.tokenId}
                          </span>
                          <span className={`inline-flex px-2 py-0.5 text-[10px] font-semibold rounded-full border ${getStatusBadge(selectedToken.status)}`}>
                            {selectedToken.status}
                          </span>
                        </div>
                        <h2 className="text-xl font-bold font-display text-slate-900 dark:text-white md:text-2xl leading-tight">
                          {selectedToken.issueTitle}
                        </h2>
                      </div>
                      
                      {/* Employee Contact block info */}
                      <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 text-xs space-y-1">
                        <p className="font-semibold text-slate-800 dark:text-slate-200">Reporter: {selectedToken.userName}</p>
                        <p className="font-mono text-[10px] text-slate-400">{selectedToken.department} Department</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 space-y-6">
                    {/* User Issue Description */}
                    <div className="bg-slate-50 dark:bg-slate-900/60 p-4.5 rounded-xl border border-slate-100 dark:border-slate-850 space-y-1.5">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block font-bold">
                        User Original Fault Log
                      </span>
                      <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                        &ldquo;{selectedToken.description}&rdquo;
                      </p>
                      
                      <div className="grid grid-cols-2 gap-4 pt-2 border-t border-slate-100 dark:border-slate-850 text-xs font-mono text-slate-500 mt-2">
                        <p>Asset Type: <span className="font-bold text-slate-800 dark:text-slate-300">{selectedToken.deviceType}</span></p>
                        <p>ID Serial tag: <span className="font-bold text-slate-800 dark:text-slate-300">{selectedToken.hardwareDeviceId || "N/A"}</span></p>
                      </div>
                    </div>

                    {/* INTERACTIVE AI DIAGNOSTICS CHECKLIST SECTION */}
                    {selectedToken.aiCheckpoints && (
                      <div className="bg-purple-50/30 dark:bg-purple-950/20 border border-purple-100/30 dark:border-purple-900/30 p-4.5 rounded-xl space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2 text-purple-800 dark:text-purple-400 font-display font-bold text-sm">
                            <Sparkles className="h-4 w-4 text-purple-500" />
                            <span>AI Diagnostic Assistant Checklist (Click to Tick)</span>
                          </div>
                          <span className="text-[10px] font-mono text-slate-400">
                            {Object.values(completedChecks[selectedToken.id] || {}).filter(Boolean).length} of 3 complete
                          </span>
                        </div>

                        <div className="space-y-2">
                          {selectedToken.aiSuggestedFix && (
                            <div className="text-[11px] text-slate-650 dark:text-slate-350 leading-relaxed font-sans bg-white/70 dark:bg-slate-900/40 p-3 rounded-lg border border-purple-100/10 mb-2.5">
                              <strong className="text-purple-600 dark:text-purple-400">Core AI Hypothesis: </strong>
                              {selectedToken.aiSuggestedFix}
                            </div>
                          )}

                          <div className="space-y-1.5">
                            {selectedToken.aiCheckpoints.map((pt, idx) => {
                              const isChecked = !!completedChecks[selectedToken.id]?.[idx];
                              return (
                                <button
                                  key={idx}
                                  type="button"
                                  onClick={() => toggleCheck(selectedToken.id, idx)}
                                  className={`w-full flex items-center justify-between text-left p-2.5 rounded-lg border transition-all text-[11px] font-mono ${
                                    isChecked 
                                      ? 'bg-purple-50/15 border-purple-200 text-purple-900 dark:text-purple-300 line-through' 
                                      : 'bg-white dark:bg-slate-900 border-slate-100 hover:border-slate-200/60 dark:border-slate-800 dark:hover:border-slate-700 text-slate-750 dark:text-slate-400'
                                  }`}
                                >
                                  <div className="flex items-center space-x-2">
                                    <span className="text-[11px] font-bold text-purple-400">[{idx + 1}]</span>
                                    <span>{pt}</span>
                                  </div>
                                  <div className={`h-4.5 w-4.5 rounded-md border flex items-center justify-center transition-colors ${
                                    isChecked ? 'bg-purple-600 border-purple-600 text-white' : 'border-slate-200 dark:border-slate-800'
                                  }`}>
                                    {isChecked && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* TASK HISTORE LOG timeline */}
                    <div className="space-y-3">
                      <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">
                        Operational Session Logs History ({selectedToken.logs.length + 1})
                      </h3>
                      
                      <div className="relative border-l border-slate-100 dark:border-slate-850 pl-5.5 space-y-4">
                        {/* Initial Created Block */}
                        <div className="relative">
                          <div className="absolute -left-[28px] top-1.5 h-2.5 w-2.5 rounded-full bg-slate-350 dark:bg-slate-650"></div>
                          <div>
                            <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                              <span className="font-bold text-slate-700 dark:text-slate-300">{selectedToken.userName}</span>
                              <span>{new Date(selectedToken.createdAt).toLocaleDateString()} {new Date(selectedToken.createdAt).toLocaleTimeString()}</span>
                            </div>
                            <p className="text-xs text-slate-500 font-sans mt-0.5">
                              Diagnostic ticket initiated on hardware node. Awaiting technician assignment.
                            </p>
                          </div>
                        </div>

                        {/* Logs Array map */}
                        {selectedToken.logs.map((lg) => (
                          <div key={lg.id} className="relative">
                            <div className="absolute -left-[28px] top-1.5 h-2.5 w-2.5 rounded-full bg-indigo-500"></div>
                            <div>
                              <div className="flex items-center justify-between text-[11px] font-mono text-slate-450">
                                <span className="font-bold text-indigo-600 dark:text-indigo-400">{lg.updatedBy}</span>
                                <span>{new Date(lg.timestamp).toLocaleDateString()} {new Date(lg.timestamp).toLocaleTimeString()}</span>
                              </div>
                              <p className="text-xs font-sans mt-0.5 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-2.5 rounded-lg text-slate-750 dark:text-slate-300">
                                {lg.technicianNote}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* STYLISH FORM FOR TECH UPDATES */}
                    <form onSubmit={handleUpdate} className="space-y-4 border-t border-slate-100 dark:border-slate-900 pt-5">
                      <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 block">
                        Record diagnostics session & publish logs
                      </span>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="tech-status" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">State Level Transition</label>
                          <select 
                            id="tech-status"
                            value={status} 
                            onChange={e => setStatus(e.target.value as Status)} 
                            className="w-full px-4 py-2 bg-slate-50 border border-slate-250 dark:bg-slate-900 dark:border-slate-850 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-550 cursor-pointer"
                          >
                            <option>{Status.PENDING}</option>
                            <option>{Status.IN_PROGRESS}</option>
                            <option>{Status.RESOLVED}</option>
                            <option>{Status.CLOSED}</option>
                          </select>
                        </div>

                        {/* Quick Note Injections */}
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Quick Note Injectors</label>
                          <div className="flex flex-wrap gap-1.5">
                            {["Cables verified.", "Cleaned heavy dust.", "Replaced paste.", "Testing system."].map(pr => (
                              <button
                                key={pr}
                                type="button"
                                onClick={() => injectQuickNote(pr)}
                                className="px-2.5 py-1 rounded bg-slate-100/80 hover:bg-slate-200/50 hover:text-slate-800 dark:bg-slate-900 dark:hover:bg-slate-850 text-[10px] font-mono text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-800 cursor-pointer transition-colors"
                              >
                                + {pr.replace(' verified.', '').replace(' heavy dust.', '').replace(' paste.', '').replace(' system.', '')}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div>
                        <label htmlFor="tech-note" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Add Diagnostic Activity Log Note</label>
                        <textarea 
                          id="tech-note" 
                          value={note} 
                          onChange={e => setNote(e.target.value)} 
                          rows={3} 
                          required
                          placeholder="Example: Replaced thermal paste over CPU heatsink, cleaned corporate fan vent. Temperature dropped by 25°C. Running system boot cycles."
                          className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 font-sans"
                        />
                      </div>

                      <div className="flex justify-end pt-2">
                        <button 
                          type="submit" 
                          disabled={isUpdating} 
                          className="px-5 py-2.5 text-xs font-bold text-white bg-indigo-650 hover:bg-indigo-500 rounded-xl flex items-center space-x-1.5 shadow-md shadow-indigo-600/10 transition-colors disabled:opacity-50 cursor-pointer"
                        >
                          {isUpdating ? (
                            <>
                              <Clock className="animate-spin h-3.5 w-3.5 mr-1" />
                              <span>Syncing logs...</span>
                            </>
                          ) : (
                            <>
                              <span>Log Activity & Update Ticket</span>
                              <Send className="h-3 w-3" />
                            </>
                          )}
                        </button>
                      </div>
                    </form>
                  </div>

                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      )}

    </div>
  );
};

export default TechnicianDashboard;
