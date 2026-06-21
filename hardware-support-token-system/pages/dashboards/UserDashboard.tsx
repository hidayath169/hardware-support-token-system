import React, { useState, useEffect } from 'react';
import { Priority, Status, Department } from '@/types';
import type { User, Token, Hardware } from '@/types';
import { analyzeIssue } from '../../services/geminiService';
import { motion, AnimatePresence } from 'motion/react';
import {
  User as UserIcon,
  Plus,
  Sparkles,
  CheckCircle2,
  Clock,
  Wrench,
  ArrowRight,
  X,
  Laptop,
  Printer,
  Tv,
  Cpu,
  Activity,
  FileText,
  BadgeAlert,
  Loader2,
  Bookmark,
  Calendar,
  Layers,
  ChevronRight,
  HelpCircle
} from 'lucide-react';

interface UserDashboardProps {
  user: User;
  tokens: Token[];
  onTokenCreate: (token: Token) => void;
  hardware: Hardware[];
}

const CreateTokenModal: React.FC<{
  user: User;
  hardware: Hardware[];
  preselectedHardwareId?: string;
  onClose: () => void;
  onCreate: (token: Token) => void;
}> = ({ user, hardware, preselectedHardwareId, onClose, onCreate }) => {
  const [issueTitle, setIssueTitle] = useState('');
  const [description, setDescription] = useState('');
  const [hardwareId, setHardwareId] = useState(preselectedHardwareId || '');
  const [manualDeviceId, setManualDeviceId] = useState('');
  const [deviceType, setDeviceType] = useState('');
  const [priority, setPriority] = useState<Priority>(Priority.MEDIUM);
  const [isCreating, setIsCreating] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  
  // Custom states of AI analysis payload 
  const [aiFix, setAiFix] = useState<string | null>(null);
  const [aiCheckpoints, setAiCheckpoints] = useState<string[]>([]);
  const [hasAnalyzed, setHasAnalyzed] = useState(false);

  useEffect(() => {
    const selectedHardware = hardware.find(h => h.id === hardwareId);
    if (selectedHardware) {
        setDeviceType(selectedHardware.deviceType);
        setManualDeviceId(''); // Clear manual input
    }
  }, [hardwareId, hardware]);

  const handleAnalyze = async () => {
    if (!description) return;
    setIsAnalyzing(true);
    setAiFix(null);
    try {
      const result = await analyzeIssue(description);
      setDeviceType(result.device_type);
      setPriority(result.priority);
      setAiFix(result.suggested_fix);
      setAiCheckpoints(result.diagnostic_checkpoints);
      setHasAnalyzed(true);
    } catch (error) {
      console.error("Failed to analyze issue:", error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsCreating(true);

    const selectedHardware = hardware.find(h => h.id === hardwareId);

    const newToken: Token = {
      id: `token-${Date.now()}`,
      tokenId: `HW-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
      issueTitle,
      deviceType,
      hardwareDeviceId: selectedHardware?.deviceId || manualDeviceId || undefined,
      description,
      priority,
      status: Status.PENDING,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      userId: user.id,
      userName: user.name,
      department: selectedHardware?.department || Department.IT, // Fallback department
      logs: [],
      aiSuggestedFix: aiFix || undefined,
      aiCheckpoints: aiCheckpoints.length > 0 ? aiCheckpoints : undefined
    };

    setTimeout(() => { // Simulate API call
      onCreate(newToken);
      setIsCreating(false);
      onClose();
    }, 600);
  };

  const userHardware = hardware.filter(h => h.assignedUserId === user.id);
  
  const deviceTypesDatalist = [
    "Desktop Computer",
    "Laptop",
    "Server",
    "Keyboard",
    "Printer",
    "Monitor",
    "Network Router",
    "Office Appliance"
  ];

  return (
    <div className="fixed inset-0 bg-slate-900/60 dark:bg-black/80 backdrop-blur-sm flex justify-center items-center z-50 p-4 overflow-y-auto">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl p-6 w-full max-w-2xl max-h-[92vh] overflow-y-auto border border-gray-100 dark:border-slate-800"
      >
        <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-4 mb-4">
          <div className="flex items-center space-x-2">
            <div className="p-1.5 bg-indigo-50 dark:bg-indigo-950/40 rounded-lg text-indigo-600 dark:text-indigo-400">
              <Plus className="h-5 w-5" />
            </div>
            <h2 className="text-xl font-bold font-display text-slate-900 dark:text-white">Create New Support Ticket</h2>
          </div>
          <button 
            onClick={onClose} 
            className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Issue Description */}
          <div>
            <label htmlFor="description" className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
              1. Describe your hardware issue in detail
            </label>
            <textarea 
              id="description" 
              value={description} 
              onChange={e => {
                setDescription(e.target.value);
                // Reset analyzed state if they change the core description 
                setHasAnalyzed(false);
              }} 
              rows={3} 
              required 
              placeholder="Example: My HP LaserJet printer has some paper jam error on tray 2. Red light blinks and refuses to grab pages."
              className="mt-1 block w-full px-4 py-3 bg-slate-50 hover:bg-slate-100/50 dark:bg-slate-950 dark:hover:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/80 text-slate-850 dark:text-slate-100 transition-all duration-150" 
            />
            
            {/* AI Diagnostics Assist Button */}
            <div className="mt-2.5 flex justify-end">
               <button 
                 type="button" 
                 onClick={handleAnalyze} 
                 disabled={isAnalyzing || !description} 
                 className="flex items-center px-4 py-2 border border-transparent text-xs font-semibold rounded-xl text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 focus:outline-none focus:ring-2 focus:ring-purple-500 disabled:opacity-50 disabled:cursor-not-allowed shadow-glow-purple shadow-purple-600/10 cursor-pointer transition-all duration-200"
               >
                  {isAnalyzing ? (
                    <>
                      <Loader2 className="animate-spin h-3.5 w-3.5 mr-2" />
                      Gemini Scanning Infrastructure...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-3.5 w-3.5 mr-2" />
                      Run Real-time AI Diagnose Check (Gemini)
                    </>
                  )}
              </button>
            </div>
          </div>

          {/* AI DIAGNOSTICS CARD OR PENDING SCAN EFFECT */}
          <AnimatePresence mode="wait">
            {isAnalyzing && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="ai-shimmer border border-purple-100 dark:border-purple-950 rounded-xl p-4.5 text-center text-xs font-mono space-y-2 text-purple-700 dark:text-purple-350"
              >
                <div className="flex items-center justify-center space-x-2">
                  <Activity className="h-4 w-4 animate-bounce text-purple-500" />
                  <span className="font-bold">ANALYZING TAXONOMY & FAULT REPLICAS</span>
                </div>
                <p className="text-slate-500 dark:text-slate-400 text-[11px] leading-relaxed">
                  [Gemini-3.5-Flash] Synthesizing description, isolating asset catalog variables, and formulating instant technical diagnostics...
                </p>
              </motion.div>
            )}

            {!isAnalyzing && hasAnalyzed && aiFix && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-purple-50/50 dark:bg-purple-950/20 border border-purple-100 dark:border-purple-900/40 rounded-xl p-4.5 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-purple-850 dark:text-purple-350 font-display font-bold text-sm">
                    <Sparkles className="h-4 w-4 text-purple-500" />
                    <span>Gemini Core AI Preflight Diagnostic</span>
                  </div>
                  <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-400 capitalize border border-purple-200 dark:border-purple-850">
                    Confidence: High
                  </span>
                </div>

                <div className="space-y-2.5">
                  <div className="bg-white/80 dark:bg-slate-900/80 p-3 rounded-lg border border-purple-100/30">
                    <p className="text-[10px] font-mono font-bold text-purple-400 dark:text-purple-400 uppercase tracking-widest flex items-center gap-1 mb-1">
                      <HelpCircle className="h-3 w-3 text-purple-500 inline" /> First-Aid Self Recommendation
                    </p>
                    <p className="text-xs text-slate-700 dark:text-slate-350 leading-relaxed font-sans">
                      {aiFix}
                    </p>
                  </div>

                  {aiCheckpoints.length > 0 && (
                    <div>
                      <p className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                        Suggested Technician Checkpoints
                      </p>
                      <ul className="text-xs font-mono text-slate-600 dark:text-slate-400 space-y-1 pl-1">
                        {aiCheckpoints.map((pt, i) => (
                          <li key={i} className="flex items-start gap-2 text-[11px]">
                            <span className="text-purple-500 mt-0.5 font-bold">[{i+1}]</span>
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Form Fields Header */}
          <div className="border-t border-slate-100 dark:border-slate-800 pt-4 space-y-4">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
              2. Validate Categorization Details
            </span>

            {/* Title */}
            <div>
              <label htmlFor="issueTitle" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Issue Title / Short Summary</label>
              <input 
                type="text" 
                id="issueTitle" 
                value={issueTitle} 
                onChange={e => setIssueTitle(e.target.value)} 
                required 
                placeholder="Example: LaserJet paper jam error tray"
                className="mt-1 block w-full px-4 py-2.5 bg-slate-50 hover:bg-slate-100/50 dark:bg-slate-950 dark:hover:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/80 text-slate-900 dark:text-slate-100 transition-all duration-150" 
              />
            </div>

            {/* Hardware list */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="hardware" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Selected Equipment Asset</label>
                <select 
                  id="hardware" 
                  value={hardwareId} 
                  onChange={e => setHardwareId(e.target.value)} 
                  className="mt-1 block w-full px-4 py-2.5 bg-slate-50 hover:bg-slate-100/50 dark:bg-slate-950 dark:hover:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/80 text-slate-900 dark:text-slate-100 transition-all duration-150 cursor-pointer"
                >
                  <option value="">None - Manual asset tag input</option>
                  {userHardware.map(hw => (
                    <option key={hw.id} value={hw.id}>{hw.deviceName} ({hw.deviceId})</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="manualDeviceId" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Device ID Serial Tag (If generic)</label>
                <input
                  type="text"
                  id="manualDeviceId"
                  value={manualDeviceId}
                  onChange={e => setManualDeviceId(e.target.value)}
                  placeholder="e.g., IT-1234, HR-5678"
                  disabled={!!hardwareId}
                  className="mt-1 block w-full px-4 py-2.5 bg-slate-50 hover:bg-slate-100/50 dark:bg-slate-950 dark:hover:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/80 text-slate-900 dark:text-slate-100 transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="deviceType" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Estimated Hardware Class</label>
                <input 
                  type="text" 
                  id="deviceType" 
                  value={deviceType} 
                  onChange={e => setDeviceType(e.target.value)} 
                  required 
                  placeholder="Laptop, Printer, Router..." 
                  list="device-types-list-user"
                  className="mt-1 block w-full px-4 py-2.5 bg-slate-50 hover:bg-slate-100/50 dark:bg-slate-950 dark:hover:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/80 text-slate-900 dark:text-slate-100 transition-all duration-150" 
                />
                <datalist id="device-types-list-user">
                  {deviceTypesDatalist.map(type => <option key={type} value={type} />)}
                </datalist>
              </div>

              <div>
                <label htmlFor="priority" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Urgency Allocation</label>
                <select 
                  id="priority" 
                  value={priority} 
                  onChange={e => setPriority(e.target.value as Priority)} 
                  className="mt-1 block w-full px-4 py-2.5 bg-slate-50 hover:bg-slate-100/50 dark:bg-slate-950 dark:hover:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/80 text-slate-900 dark:text-slate-100 transition-all duration-150 cursor-pointer"
                >
                  <option value={Priority.LOW}>Low - Deferrable</option>
                  <option value={Priority.MEDIUM}>Medium - Normal operations</option>
                  <option value={Priority.HIGH}>High - Critical block</option>
                </select>
              </div>
            </div>
          </div>

          <div className="mt-6 flex justify-end space-x-3 border-t border-slate-100 dark:border-slate-800 pt-4">
            <button 
              type="button" 
              onClick={onClose} 
              className="px-4 py-2.5 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-950 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
            >
              Cancel Request
            </button>
            <button 
              type="submit" 
              disabled={isCreating} 
              className="px-5 py-2.5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl focus:outline-none shadow-md shadow-indigo-600/10 flex items-center space-x-1.5 transition-colors disabled:opacity-50"
            >
              {isCreating ? (
                <>
                  <Loader2 className="animate-spin h-3.5 w-3.5 mr-1" />
                  <span>Submitting Token...</span>
                </>
              ) : (
                <>
                  <span>Deploy Support Token</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </>
              )}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

// IMMERSIVE CUSTOM SUPPORT TICKET CONSOLE TIMELINE MODAL
const TicketTimelineModal: React.FC<{
  token: Token;
  onClose: () => void;
}> = ({ token, onClose }) => {
  const getStatusStyle = (status: Status) => {
    switch (status) {
      case Status.PENDING: return { bg: 'bg-yellow-50 dark:bg-yellow-950/20 text-yellow-700 dark:text-yellow-400 border-yellow-200/50', label: 'Pending Dispatch' };
      case Status.IN_PROGRESS: return { bg: 'bg-blue-50 dark:bg-blue-950/20 text-blue-700 dark:text-blue-450 border-blue-200/50', label: 'Under Diagnostic investigation' };
      case Status.RESOLVED: return { bg: 'bg-green-50 dark:bg-green-950/20 text-green-700 dark:text-green-400 border-green-200/50', label: 'Resolved successfully' };
      case Status.CLOSED: return { bg: 'bg-slate-50 dark:bg-slate-900/60 text-slate-600 dark:text-slate-400 border-slate-200/50', label: 'Closed' };
      default: return { bg: 'bg-slate-50 text-slate-600', label: 'Status Unknown' };
    }
  };

  const statusMeta = getStatusStyle(token.status);

  return (
    <div className="fixed inset-0 bg-slate-900/60 dark:bg-black/80 backdrop-blur-sm flex justify-center items-center z-50 p-4 overflow-y-auto">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl p-6 w-full max-w-lg border border-gray-100 dark:border-slate-800"
      >
        {/* Modal Top Header */}
        <div className="flex justify-between items-start border-b border-slate-100 dark:border-slate-800 pb-3 mb-4">
          <div>
            <span className="text-[10px] uppercase font-mono tracking-widest text-indigo-600 dark:text-indigo-400 font-bold block mb-1">
              Active Corporate Ticket
            </span>
            <h2 className="text-xl font-bold font-display text-slate-900 dark:text-white leading-tight">
              {token.issueTitle}
            </h2>
            <p className="text-xs font-mono text-slate-400 mt-1 flex items-center gap-1.5">
              <Bookmark className="h-3 w-3 text-slate-300" /> Token ID: {token.tokenId}
            </p>
          </div>
          <button 
            onClick={onClose} 
            className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Console stats column */}
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <span className={`px-2.5 py-1 text-xs font-semibold rounded-lg border ${statusMeta.bg}`}>
              {statusMeta.label}
            </span>
            <span className={`px-2 py-1 text-xs font-mono font-bold rounded-lg border ${
              token.priority === Priority.HIGH ? 'bg-red-50 text-red-700 border-red-150 dark:bg-red-950/20 dark:text-red-400 dark:border-red-900/30' :
              token.priority === Priority.MEDIUM ? 'bg-blue-50 text-blue-700 border-blue-150 dark:bg-blue-950/20 dark:text-blue-400 dark:border-blue-900/30' :
              'bg-slate-50 text-slate-600 border-slate-150 dark:bg-slate-950 dark:text-slate-400'
            }`}>
              Priority: {token.priority}
            </span>
          </div>

          <div className="bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 p-4 rounded-xl space-y-2">
            <p className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
              Core Fault description
            </p>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-sans">
              {token.description}
            </p>
            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-[11px] font-mono text-slate-500">
              <p>Hardware Class: <span className="text-slate-800 dark:text-white font-semibold">{token.deviceType}</span></p>
              <p>Serials Node: <span className="text-slate-800 dark:text-white font-semibold">{token.hardwareDeviceId || 'N/A'}</span></p>
            </div>
          </div>

          {/* AI Self-Help if available */}
          {token.aiSuggestedFix && (
            <div className="bg-purple-50/40 dark:bg-purple-950/20 border border-purple-100/40 dark:border-purple-900/30 p-3.5 rounded-xl space-y-1.5">
              <p className="text-[10px] font-mono font-bold text-purple-600 dark:text-purple-400 uppercase tracking-widest flex items-center gap-1">
                <Sparkles className="h-3 w-3 text-purple-500" /> Suggested AI First Aid Advice
              </p>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                {token.aiSuggestedFix}
              </p>
            </div>
          )}

          {/* TIMELINE OF SERVICE RECORDS */}
          <div>
            <h3 className="text-xs font-mono font-bold uppercase text-slate-400 dark:text-slate-500 tracking-wider mb-3">
              Support Desks Logs Timeline ({token.logs.length + 1})
            </h3>
            
            <div className="relative border-l border-slate-100 dark:border-slate-800 ml-2.5 pl-5.5 space-y-4">
              
              {/* Timeline item: Dispatch */}
              <div className="relative">
                <div className="absolute -left-[30px] top-1 h-3.5 w-3.5 rounded-full bg-indigo-500 border-2 border-white dark:border-slate-900 flex items-center justify-center"></div>
                <div>
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                    <span className="font-bold text-slate-700 dark:text-slate-300">Ticket Initialized</span>
                    <span>{new Date(token.createdAt).toLocaleTimeString()}</span>
                  </div>
                  <p className="text-xs text-slate-550 dark:text-slate-400 leading-relaxed mt-0.5">
                    Ticket opened by {token.userName} ({token.department} Dept). Awaiting diagnostic technician routing.
                  </p>
                </div>
              </div>

              {/* Timberline logs items */}
              {token.logs.map((lg) => (
                <div key={lg.id} className="relative">
                  <div className="absolute -left-[30px] top-1 h-3.5 w-3.5 rounded-full bg-slate-300 dark:bg-slate-700 border-2 border-white dark:border-slate-900"></div>
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                      <span className="font-bold text-indigo-600 dark:text-indigo-400">{lg.updatedBy}</span>
                      <span>{new Date(lg.timestamp).toLocaleTimeString()}</span>
                    </div>
                    <p className="text-xs text-slate-650 dark:text-slate-300 leading-relaxed mt-0.5 bg-slate-50 dark:bg-slate-950 p-2.5 rounded-lg border border-slate-100/50 dark:border-slate-850">
                      {lg.technicianNote}
                    </p>
                  </div>
                </div>
              ))}

              {/* Assigned Technician placeholder */}
              {token.assignedTo && (
                <div className="relative border-t border-dashed border-slate-100 dark:border-slate-800 pt-3 flex items-center justify-between text-xs font-mono text-slate-500">
                  <span className="flex items-center gap-1.5 uppercase tracking-wider text-[10px]">
                    <Wrench className="h-3 w-3 text-slate-400" /> Operator assigned
                  </span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">
                    {token.assignedTechnicianName}
                  </span>
                </div>
              )}

            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-end border-t border-slate-100 dark:border-slate-800 pt-4">
          <button 
            onClick={onClose} 
            className="w-full px-4 py-2 bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-300 transition-colors"
          >
            Close Support Console
          </button>
        </div>
      </motion.div>
    </div>
  );
};

const UserDashboard: React.FC<UserDashboardProps> = ({ user, tokens, onTokenCreate, hardware }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [preselectedHwId, setPreselectedHwId] = useState<string | undefined>(undefined);
  const [selectedTicket, setSelectedTicket] = useState<Token | null>(null);

  const getStatusColor = (status: Status) => {
    switch (status) {
      case Status.PENDING: return 'bg-amber-50 text-amber-700 border-amber-200/50 dark:bg-amber-950/20 dark:text-amber-400 dark:border-amber-900/30';
      case Status.IN_PROGRESS: return 'bg-blue-50 text-blue-700 border-blue-200/50 dark:bg-blue-950/20 dark:text-blue-400 dark:border-blue-900/30';
      case Status.RESOLVED: return 'bg-green-50 text-green-700 border-green-200/50 dark:bg-green-950/20 dark:text-green-400 dark:border-green-900/30';
      case Status.CLOSED: return 'bg-slate-50 text-slate-600 border-slate-200/50 dark:bg-slate-900 dark:text-slate-400 dark:border-slate-800';
      default: return 'bg-slate-50 text-slate-600';
    }
  };

  const myHardware = hardware.filter(h => h.assignedUserId === user.id);

  const triggerModalWithHardware = (hwId: string) => {
    setPreselectedHwId(hwId);
    setIsModalOpen(true);
  };

  const triggerStandardModal = () => {
    setPreselectedHwId(undefined);
    setIsModalOpen(true);
  };

  // Tallies for overview 
  const totalRaised = tokens.length;
  const activeInProgress = tokens.filter(t => t.status === Status.IN_PROGRESS || t.status === Status.PENDING).length;
  const totalResolved = tokens.filter(t => t.status === Status.RESOLVED || t.status === Status.CLOSED).length;

  return (
    <div className="space-y-8 font-sans max-w-7xl mx-auto pb-10">
      
      {/* Upper branding layout */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest block mb-1">
            Enterprise Client Console
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 dark:text-white tracking-tight">
            My Hardware Central
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Submit repair sessions, request real-time diagnostics, and review technical logs.
          </p>
        </div>
        <button
          onClick={triggerStandardModal}
          className="inline-flex items-center px-4.5 py-2.5 border border-transparent text-sm font-semibold rounded-xl text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 transition-all duration-150 shadow-md shadow-indigo-600/10 cursor-pointer"
        >
          <Plus className="h-4.5 w-4.5 mr-1.5" />
          Create Support Token
        </button>
      </div>

      {/* Visual KPI Bento stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        
        {/* User Card */}
        <div id="kpi-user" className="bg-white dark:bg-slate-800 shadow-premium p-4.5 rounded-2xl border border-gray-100 dark:border-slate-800/60 flex items-center space-x-3.5">
          <div className="p-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400">
            <UserIcon className="h-5 w-5" />
          </div>
          <div>
            <p className="text-[10px] uppercase font-mono font-bold text-slate-400 tracking-wider">Employee Owner</p>
            <p className="font-bold text-sm text-slate-800 dark:text-slate-100 truncate">{user.name}</p>
          </div>
        </div>

        {/* Total tickets */}
        <div id="kpi-total" className="bg-white dark:bg-slate-800 shadow-premium p-4.5 rounded-2xl border border-gray-100 dark:border-slate-800/60 flex items-center space-x-3.5">
          <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 text-slate-650 dark:text-slate-450">
            <FileText className="h-5 w-5" />
          </div>
          <div>
            <p className="text-[10px] uppercase font-mono font-bold text-slate-400 tracking-wider">Total Raised</p>
            <p className="text-xl font-extrabold font-display text-slate-900 dark:text-white leading-none mt-0.5">{totalRaised}</p>
          </div>
        </div>

        {/* Active In-Progress */}
        <div id="kpi-active" className="bg-white dark:bg-slate-800 shadow-premium p-4.5 rounded-2xl border border-gray-100 dark:border-slate-800/60 flex items-center space-x-3.5">
          <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400">
            <Clock className="h-5 w-5" />
          </div>
          <div>
            <p className="text-[10px] uppercase font-mono font-bold text-slate-400 tracking-wider">Active Backlog</p>
            <p className="text-xl font-extrabold font-display text-slate-900 dark:text-white leading-none mt-0.5">{activeInProgress}</p>
          </div>
        </div>

        {/* Total Resolved */}
        <div id="kpi-resolved" className="bg-white dark:bg-slate-800 shadow-premium p-4.5 rounded-2xl border border-gray-100 dark:border-slate-800/60 flex items-center space-x-3.5">
          <div className="p-2.5 rounded-xl bg-green-50 dark:bg-green-950/30 text-green-600 dark:text-green-400">
            <CheckCircle2 className="h-5 w-5" />
          </div>
          <div>
            <p className="text-[10px] uppercase font-mono font-bold text-slate-400 tracking-wider">Resolved Ready</p>
            <p className="text-xl font-extrabold font-display text-slate-900 dark:text-white leading-none mt-0.5">{totalResolved}</p>
          </div>
        </div>

      </div>

      {/* REGISTERED OFFICE HARDWARE ASSETS AS GRID SECTIONS */}
      <div className="space-y-3">
        <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
          My Assigned Equipment Inventory ({myHardware.length})
        </h3>
        {myHardware.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {myHardware.map((hw) => {
              // Check if there's any active ticket for this hardware 
              const activeHwTicket = tokens.find(t => t.hardwareDeviceId === hw.deviceId && t.status !== Status.RESOLVED && t.status !== Status.CLOSED);
              
              return (
                <div key={hw.id} className="bg-white dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800/80 p-4 rounded-2xl shadow-premium hover:border-slate-200 dark:hover:border-slate-700 transition-all duration-150 flex flex-col justify-between space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="p-2.5 bg-slate-50 dark:bg-slate-900 rounded-xl text-slate-500 dark:text-slate-400">
                        {hw.deviceType.toLowerCase().includes('laptop') ? <Laptop className="h-5 w-5" /> : 
                         hw.deviceType.toLowerCase().includes('printer') ? <Printer className="h-5 w-5" /> : 
                         <Tv className="h-5 w-5" />}
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 dark:text-white text-sm">{hw.deviceName}</p>
                        <p className="text-[10px] font-mono text-slate-400 mt-0.5">{hw.deviceId}</p>
                      </div>
                    </div>
                    {activeHwTicket ? (
                      <span className="px-2 py-0.5 text-[9px] font-mono font-bold rounded-full bg-amber-50 text-amber-700 dark:bg-amber-955/20 dark:text-amber-400 border border-amber-200/40 uppercase tracking-wider flex items-center gap-1">
                        <Activity className="h-2 w-2 text-amber-500 animate-pulse" /> Repairing
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 text-[9px] font-mono font-bold rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-955/20 dark:text-emerald-400 border border-emerald-200/40 uppercase tracking-wider flex items-center gap-1">
                        <CheckCircle2 className="h-2.5 w-2.5 text-emerald-500" /> Operational
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-50 dark:border-slate-900 pt-3 text-xs">
                    <span className="font-mono text-slate-400">
                      Dept: {hw.department}
                    </span>
                    <button 
                      onClick={() => triggerModalWithHardware(hw.id)}
                      className="text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 font-semibold inline-flex items-center gap-0.5 transition-colors cursor-pointer"
                    >
                      Report Issue <ChevronRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="p-5.5 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl text-center text-xs text-slate-400">
            No specific devices registered to your account registry. You can still report issues using standard serial tags below.
          </div>
        )}
      </div>

      {/* SUPPORT TOKENS DATABASE TABLE */}
      <div className="space-y-3">
        <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
          Historic repair tickets & progress
        </h3>

        <div className="bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-800/85 rounded-2xl overflow-hidden shadow-premium">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-105 dark:divide-slate-800/80">
              <thead className="bg-slate-50/70 dark:bg-slate-900/40 text-slate-450 dark:text-slate-350 select-none">
                <tr>
                  <th scope="col" className="px-6 py-4.5 text-left text-[11px] font-mono font-bold uppercase tracking-wider">Token ID</th>
                  <th scope="col" className="px-6 py-4.5 text-left text-[11px] font-mono font-bold uppercase tracking-wider max-w-sm">Summary Issue</th>
                  <th scope="col" className="px-6 py-4.5 text-left text-[11px] font-mono font-bold uppercase tracking-wider">Hardware</th>
                  <th scope="col" className="px-6 py-4.5 text-left text-[11px] font-mono font-bold uppercase tracking-wider">Urgency</th>
                  <th scope="col" className="px-6 py-4.5 text-left text-[11px] font-mono font-bold uppercase tracking-wider">System Status</th>
                  <th scope="col" className="px-6 py-4.5 scope-col text-right text-[11px] font-mono font-bold uppercase tracking-wide">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 font-sans text-xs text-slate-755 dark:text-slate-300">
                {tokens.map(token => (
                  <tr key={token.id} className="hover:bg-slate-50/40 dark:hover:bg-slate-900/20 transition-colors">
                    <td className="px-6 py-4 font-mono font-semibold text-slate-900 dark:text-slate-100 whitespace-nowrap">
                      {token.tokenId}
                    </td>
                    <td className="px-6 py-4 font-medium max-w-sm">
                      <div className="font-semibold text-slate-800 dark:text-slate-100 truncate">{token.issueTitle}</div>
                      <div className="text-slate-400 dark:text-slate-500 font-normal truncate mt-0.5">{token.description}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="font-semibold">{token.deviceType}</span>
                      <span className="text-slate-400 font-mono text-[10px] block mt-0.5">{token.hardwareDeviceId || 'N/A'}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-0.5 text-[10px] font-mono font-bold rounded-md ${
                        token.priority === Priority.HIGH ? 'bg-red-50 text-red-700 border border-red-100 dark:bg-red-950/20 dark:text-red-400 dark:border-red-900/30' :
                        token.priority === Priority.MEDIUM ? 'bg-blue-50 text-blue-700 border border-blue-100 dark:bg-blue-950/20 dark:text-blue-400 dark:border-blue-900/30' :
                        'bg-slate-50 text-slate-600 border border-slate-100 dark:bg-slate-900 dark:text-slate-400 dark:border-slate-800'
                      }`}>
                        {token.priority}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold rounded-full border ${getStatusColor(token.status)}`}>
                        <span className={`h-1.5 w-1.5 rounded-full ${
                          token.status === Status.PENDING ? 'bg-amber-400 animate-pulse' :
                          token.status === Status.IN_PROGRESS ? 'bg-blue-500 animate-pulse' :
                          token.status === Status.RESOLVED ? 'bg-green-500' : 'bg-slate-400'
                        }`} />
                        {token.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right font-medium">
                      <button 
                        onClick={() => setSelectedTicket(token)} 
                        className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 text-[11px] font-bold text-indigo-600 dark:text-indigo-400 transition-colors inline-block cursor-pointer"
                      >
                        Console Tracker
                      </button>
                    </td>
                  </tr>
                ))}
                {tokens.length === 0 && (
                    <tr>
                        <td colSpan={6} className="text-center py-12">
                          <HelpCircle className="h-10 w-10 text-slate-300 dark:text-slate-700 mx-auto mb-3" />
                          <p className="font-semibold text-slate-700 dark:text-slate-300">No support tokens created</p>
                          <p className="text-slate-400 text-xs mt-0.5">Need help? Select an office asset or click create token above to initiate diagnostics.</p>
                        </td>
                    </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <CreateTokenModal 
            user={user} 
            hardware={hardware} 
            preselectedHardwareId={preselectedHwId}
            onClose={() => setIsModalOpen(false)} 
            onCreate={onTokenCreate} 
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedTicket && (
          <TicketTimelineModal 
            token={selectedTicket} 
            onClose={() => setSelectedTicket(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default UserDashboard;
