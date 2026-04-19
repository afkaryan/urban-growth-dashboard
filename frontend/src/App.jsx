import React, { useState, useEffect } from 'react';
import FileUpload from './components/FileUpload';
import Dashboard from './components/Dashboard';
import Login from './components/Login';
import { predictGrowth, loginUser } from './services/api';
import { 
  ShieldCheck, 
  Terminal, 
  LineChart, 
  Command, 
  Bell, 
  ChevronDown,
  Sparkles,
  Zap,
  LayoutDashboard,
  Sun,
  Moon,
  Activity,
  Layers,
  Search,
  ArrowRight,
  Database,
  History,
  TrendingUp,
  Clock,
  ChevronRight,
  Play,
  Cpu,
  LogOut,
  Settings,
  Plus,
  FileText,
  BarChart3
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion'; // eslint-disable-line no-unused-vars

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error", error, errorInfo);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="p-10 bg-red-50 text-red-700 rounded-xl border border-red-200">
          <h2 className="text-lg font-bold mb-2">Something went wrong</h2>
          <p className="text-sm font-mono whitespace-pre-wrap">{this.state.error?.toString()}</p>
          <button onClick={() => window.location.reload()} className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg">Reload App</button>
        </div>
      );
    }
    return this.props.children;
  }
}

import { 
  BrowserRouter as Router, 
  Routes, 
  Route, 
  NavLink, 
  useNavigate, 
  useLocation,
  Navigate
} from 'react-router-dom';

// New Components (to be created)
const AuditLog = ({ logs }) => (
  <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
    <div className="pb-6 border-b border-[var(--border-subtle)]">
      <h1 className="text-2xl font-bold tracking-tight">System Audit Log</h1>
      <p className="text-xs text-[var(--text-muted)] mt-1">Traceability of all automated and manual actions.</p>
    </div>
    <div className="card-prod overflow-hidden">
      <table className="w-full text-left text-sm">
        <thead className="bg-[var(--bg-app)] border-b border-[var(--border-subtle)] uppercase text-[10px] font-bold tracking-wider text-[var(--text-muted)]">
          <tr>
            <th className="px-6 py-4">Action</th>
            <th className="px-6 py-4">Timestamp</th>
            <th className="px-6 py-4 text-right">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--border-subtle)]">
          {logs.map((log, i) => (
            <tr key={i} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
              <td className="px-6 py-4 font-semibold">{log.action}</td>
              <td className="px-6 py-4 text-[var(--text-muted)] font-mono">{new Date(log.timestamp).toLocaleString()}</td>
              <td className="px-6 py-4 text-right">
                <span className="px-2 py-0.5 rounded-full bg-green-100 text-green-700 text-[9px] font-black uppercase">Success</span>
              </td>
            </tr>
          ))}
          {logs.length === 0 && (
            <tr>
              <td colSpan="3" className="px-6 py-10 text-center text-[var(--text-muted)] italic">No actions recorded yet.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  </div>
);

const DataSources = ({ datasets }) => (
  <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
    <div className="pb-6 border-b border-[var(--border-subtle)]">
      <h1 className="text-2xl font-bold tracking-tight">Data Sources</h1>
      <p className="text-xs text-[var(--text-muted)] mt-1">Managed repository of ingested real estate metadata.</p>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {datasets.map((ds, i) => (
        <div key={i} className="card-prod p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="p-2 bg-blue-50 dark:bg-blue-900/20 text-blue-600 rounded-lg">
              <Database size={18} />
            </div>
            <span className="text-[10px] font-bold text-[var(--text-muted)] uppercase">{ds.format}</span>
          </div>
          <div>
            <h4 className="font-bold truncate" title={ds.name}>{ds.name}</h4>
            <p className="text-[10px] text-[var(--text-muted)] mt-1">{ds.rowCount} nodes identified</p>
          </div>
          <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-wider">
            <span>Uploaded {ds.date}</span>
            <button className="text-blue-600 hover:underline">Re-process</button>
          </div>
        </div>
      ))}
      {datasets.length === 0 && (
        <div className="col-span-full py-20 text-center card-prod border-dashed">
          <p className="text-sm text-[var(--text-muted)]">No datasets currently indexed.</p>
        </div>
      )}
    </div>
  </div>
);

function AppContent() {
  const [data, setData] = useState(() => {
    const saved = localStorage.getItem('urbancore_last_result');
    return saved ? JSON.parse(saved) : null;
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('urbancore_theme');
    return saved ? saved === 'dark' : false;
  });
  const [lastUpdated, setLastUpdated] = useState("Just now");
  const [analysisHistory, setAnalysisHistory] = useState(() => {
    const saved = localStorage.getItem('urbancore_history');
    return saved ? JSON.parse(saved) : [];
  });
  const [auditLogs, setAuditLogs] = useState(() => {
    const saved = localStorage.getItem('urbancore_logs');
    return saved ? JSON.parse(saved) : [];
  });
  const [datasets, setDatasets] = useState(() => {
    const saved = localStorage.getItem('urbancore_datasets');
    return saved ? JSON.parse(saved) : [];
  });
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('urbancore_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [token, setToken] = useState(localStorage.getItem('urbancore_token') || null);
  
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogin = async (username, password) => {
    setLoading(true);
    setError(null);
    try {
      const data = await loginUser(username, password);
      setToken(data.token);
      setUser(data.user);
      localStorage.setItem('urbancore_token', data.token);
      localStorage.setItem('urbancore_user', JSON.stringify(data.user));
      addAuditLog(`User ${username} session initialized`);
      navigate('/dashboard');
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('urbancore_token');
    localStorage.removeItem('urbancore_user');
    addAuditLog("Session terminated");
    navigate('/login');
  };

  const ProtectedRoute = ({ children }) => {
    if (!token) {
      return <Navigate to="/login" replace />;
    }
    return children;
  };

  // Theme Sync
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('urbancore_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('urbancore_theme', 'light');
    }
  }, [isDarkMode]);

  const addAuditLog = (action) => {
    const newLog = { action, timestamp: new Date().toISOString() };
    const updatedLogs = [newLog, ...auditLogs].slice(0, 50);
    setAuditLogs(updatedLogs);
    localStorage.setItem('urbancore_logs', JSON.stringify(updatedLogs));
  };

  const handleUpload = async (file) => {
    setLoading(true);
    setError(null);
    addAuditLog(`Initiated upload: ${file.name}`);
    
    try {
      const result = await predictGrowth(file);
      const results = result.data;
      
      setData(results);
      localStorage.setItem('urbancore_last_result', JSON.stringify(results));
      
      const newDataset = {
        name: file.name,
        date: new Date().toLocaleDateString(),
        rowCount: results.length,
        format: file.name.split('.').pop().toUpperCase()
      };
      const updatedDatasets = [newDataset, ...datasets];
      setDatasets(updatedDatasets);
      localStorage.setItem('urbancore_datasets', JSON.stringify(updatedDatasets));

      const newEntry = {
        name: file.name.split('.')[0],
        date: new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
        timestamp: new Date().toISOString(),
        score: Math.round(results.reduce((acc, curr) => acc + (curr.growth_score || 0), 0) / results.length),
        id: Math.random().toString(36).substr(2, 9)
      };

      const updatedHistory = [newEntry, ...analysisHistory].slice(0, 10);
      setAnalysisHistory(updatedHistory);
      localStorage.setItem('urbancore_history', JSON.stringify(updatedHistory));
      
      setLastUpdated(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
      addAuditLog(`Analysis completed: ${file.name}`);
      
      // Navigate to dashboard/analytics if not there
      if (location.pathname !== '/dashboard') navigate('/dashboard');
      
    } catch (err) {
      setError(err);
      addAuditLog(`Process failure: ${file.name}`);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setData(null);
    setError(null);
    localStorage.removeItem('urbancore_last_result');
    addAuditLog("Workspace reset");
  };

  const loadFromHistory = (entry) => {
    alert(`Loading historical data for: ${entry.name}`);
    addAuditLog(`Restored analysis: ${entry.name}`);
  };

  const avgGrowth = analysisHistory.length > 0 
    ? (analysisHistory.reduce((acc, curr) => acc + curr.score, 0) / analysisHistory.length).toFixed(1)
    : "0.0";

  const handleGuestLogin = () => {
    handleLogin('guest', 'guest');
  };

  const isLoginPage = location.pathname === '/login';

  if (isLoginPage) {
    return (
      <Routes>
        <Route path="/login" element={<Login onLogin={handleLogin} onGuestLogin={handleGuestLogin} isLoading={loading} error={error} />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  }

  return (
    <div className="flex h-screen bg-[var(--bg-app)] text-[var(--text-main)] overflow-hidden font-sans selection:bg-blue-500/30">
      
      {/* Sidebar - Fixed/Clinical Width */}
      <aside className="w-64 flex flex-col bg-[var(--bg-card)] border-r border-[var(--border-subtle)] z-50">
        <div className="p-5 overflow-y-auto">
          <div className="flex items-center space-x-2.5 mb-8 px-1">
            <div className="bg-blue-600 p-1.5 rounded-lg shrink-0">
              <Command className="w-4 h-4 text-white" />
            </div>
            <span className="text-base font-bold tracking-tight">UrbanCore</span>
          </div>

          <nav className="space-y-0.5">
            <SidebarNavItem to="/dashboard" icon={<LayoutDashboard size={16} />} label="Overview" />
            <SidebarNavItem to="/analytics" icon={<Activity size={16} />} label="Analytics" />
            <SidebarNavItem to="/audit-log" icon={<History size={16} />} label="Audit Log" />
            <SidebarNavItem to="/data-sources" icon={<Database size={16} />} label="Data Sources" />
          </nav>

          {analysisHistory.length > 0 && (
             <div className="mt-10 space-y-4">
                <h3 className="text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)] px-3">Recent Analyses</h3>
                <div className="space-y-1">
                   {analysisHistory.map(entry => (
                      <button 
                        key={entry.id}
                        onClick={() => loadFromHistory(entry)}
                        className="w-full flex items-center justify-between px-3 py-2 rounded-md hover:bg-[var(--bg-app)] text-xs transition-colors group"
                      >
                         <span className="truncate max-w-[120px] text-[var(--text-muted)] group-hover:text-[var(--text-main)]">{entry.name}</span>
                         <span className="font-bold text-blue-600 opacity-60">{entry.score}%</span>
                      </button>
                   ))}
                </div>
             </div>
          )}
        </div>

        <div className="mt-auto p-5 border-t border-[var(--border-subtle)]">
           <SidebarNavItem to="/settings" icon={<Settings size={16} />} label="Settings" />
        </div>
      </aside>

      {/* Main Container */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Header - Compressed Height */}
        <header className="h-14 px-6 flex items-center justify-between sticky top-0 z-40 bg-[var(--bg-card)] border-b border-[var(--border-subtle)]">
          <div className="flex items-center space-x-2 text-[11px] font-medium text-[var(--text-muted)]">
             <span>Workspace</span>
             <ChevronRight size={12} />
             <span className="text-[var(--text-main)] font-semibold uppercase tracking-wider">{location.pathname.replace('/', '')}</span>
          </div>

          <div className="flex items-center space-x-3">
            <button onClick={() => setIsDarkMode(!isDarkMode)} className="p-2 text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors">
              {isDarkMode ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button className="p-2 text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors">
              <Bell size={16} />
            </button>
            <div className="h-6 w-px bg-[var(--border-subtle)] mx-1"></div>
            <div className="flex items-center space-x-2 pl-1 cursor-pointer group relative">
              <div className="w-7 h-7 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center border border-[var(--border-subtle)] overflow-hidden">
                <img src={`https://api.dicebear.com/7.x/identicon/svg?seed=${user?.username || 'Admin'}`} alt="User" className="w-6 h-6" />
              </div>
              <ChevronDown size={12} className="text-[var(--text-muted)]" />
              
              {/* Dropdown - Simple for now */}
              <div className="absolute top-full right-0 mt-2 w-48 bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none group-hover:pointer-events-auto z-50 overflow-hidden">
                <div className="px-4 py-3 border-b border-[var(--border-subtle)]">
                  <p className="text-xs font-bold truncate">{user?.name || 'Guest User'}</p>
                  <p className="text-[10px] text-[var(--text-muted)] truncate">{user?.username || 'guest'}</p>
                </div>
                <button 
                  onClick={handleLogout}
                  className="w-full px-4 py-2 text-left text-[10px] font-bold text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 flex items-center gap-2 transition-colors uppercase tracking-widest"
                >
                  <LogOut size={12} />
                  Terminate Session
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Action-First Content Viewport */}
        <main className="flex-1 overflow-y-auto w-full max-w-[1400px] mx-auto p-6 lg:p-8">
          <ErrorBoundary>
            <Routes>
              <Route path="/login" element={<Login onLogin={handleLogin} isLoading={loading} error={error} />} />
              
              <Route path="/dashboard" element={
                <ProtectedRoute>
                  <AnimatePresence mode="wait">
                    {!data ? (
                      <motion.div 
                        key="workbench"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
                      >
                        {/* Left: Operational Context (40%) */}
                        <div className="lg:col-span-5 space-y-6">
                           <div className="space-y-4">
                              <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">System Context</h3>
                              <div className="grid grid-cols-2 gap-4">
                                 <MiniMetric label="Session Active" value={lastUpdated} icon={<Clock size={14} />} />
                                 <MiniMetric label="Avg Growth" value={`${avgGrowth}%`} icon={<TrendingUp size={14} />} />
                                 <MiniMetric label="Nodes" value={`${datasets.length * 12 + 24} Nodes`} icon={<Cpu size={14} />} />
                                 <MiniMetric label="Model status" value="Active" icon={<Zap size={14} />} />
                              </div>
                           </div>

                           <div className="space-y-4">
                              <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">Recent Activity</h3>
                              <div className="card-prod divide-y divide-[var(--border-subtle)]">
                                 {analysisHistory.length > 0 ? (
                                   analysisHistory.map(entry => (
                                     <HistoryRow key={entry.id} name={entry.name} date={entry.date} score={entry.score} />
                                   ))
                                 ) : (
                                   <div className="p-8 text-center text-[10px] text-[var(--text-muted)] uppercase tracking-wider font-bold italic">
                                      No analysis history available
                                   </div>
                                 )}
                              </div>
                           </div>
                        </div>

                        {/* Right: Primary Command Portal (60%) */}
                        <div className="lg:col-span-7">
                           <div className="card-prod p-1 px-1 bg-[var(--bg-app)] border-none shadow-none">
                              <div className="p-8 lg:p-10 space-y-8 bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-xl shadow-sm">
                                <div className="space-y-2">
                                  <h2 className="text-xl font-bold tracking-tight">Market Growth Analysis</h2>
                                  <p className="text-xs text-[var(--text-muted)] leading-relaxed max-w-sm">
                                    Identify high-velocity corridors by processing metropolitan real estate datasets.
                                  </p>
                                </div>
                                
                                <div className="pt-2">
                                  <FileUpload onUploadSuccess={handleUpload} isLoading={loading} />
                                </div>

                                <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[var(--border-subtle)]">
                                   <StepNote icon={<Database size={12} />} text="Ingest" />
                                   <StepNote icon={<BarChart3 size={12} />} text="Analyze" />
                                   <StepNote icon={<ShieldCheck size={12} />} text="Export" />
                                </div>
                              </div>
                           </div>

                           {error && (
                              <div className="mt-6 p-4 rounded-lg bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 text-xs font-semibold flex items-center gap-3">
                                <div className="w-6 h-6 rounded bg-red-500 text-white flex items-center justify-center shrink-0">!</div>
                                <span>{error}</span>
                              </div>
                           )}
                        </div>
                      </motion.div>
                    ) : (
                      <Dashboard key="dashboard" data={data} onReset={handleReset} isDark={isDarkMode} lastUpdated={lastUpdated} onExport={() => addAuditLog("Report Exported")} />
                    )}
                  </AnimatePresence>
                </ProtectedRoute>
              } />
              
              <Route path="/analytics" element={<ProtectedRoute><Dashboard data={data || []} onReset={handleReset} isDark={isDarkMode} lastUpdated={lastUpdated} onExport={() => addAuditLog("Analytics Exported")} /></ProtectedRoute>} />
              <Route path="/audit-log" element={<ProtectedRoute><AuditLog logs={auditLogs} /></ProtectedRoute>} />
              <Route path="/data-sources" element={<ProtectedRoute><DataSources datasets={datasets} /></ProtectedRoute>} />
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </ErrorBoundary>
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

/* Internal Atomic Components */
const SidebarNavItem = ({ to, icon, label }) => (
  <NavLink 
    to={to}
    className={({ isActive }) => `w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
      isActive 
        ? 'bg-blue-600/10 text-blue-600 dark:text-blue-400' 
        : 'text-[var(--text-muted)] hover:bg-[var(--bg-app)] hover:text-[var(--text-main)]'
    }`}
  >
    {icon}
    <span>{label}</span>
  </NavLink>
);

const MiniMetric = ({ label, value, icon }) => (
  <div className="card-prod p-4 flex flex-col gap-1.5">
    <div className="flex items-center justify-between text-[var(--text-muted)]">
       {icon}
       <span className="text-[10px] font-bold uppercase tracking-wider">{label}</span>
    </div>
    <span className="text-base font-bold tracking-tight">{value}</span>
  </div>
);

const HistoryRow = ({ name, date, score }) => (
  <div className="p-3.5 flex items-center justify-between hover:bg-[var(--bg-app)] transition-colors cursor-pointer group">
    <div className="flex items-center gap-3 text-xs">
       <div className="p-1.5 rounded-md bg-gray-50 dark:bg-gray-800 text-[var(--text-muted)] group-hover:text-blue-500 transition-colors">
          <FileText size={14} />
       </div>
       <div className="flex flex-col">
          <span className="font-bold">{name}</span>
          <span className="text-[10px] text-[var(--text-muted)]">{date}</span>
       </div>
    </div>
    <span className="text-xs font-black text-blue-600">{score}%</span>
  </div>
);

const StepNote = ({ icon, text }) => (
  <div className="flex items-center justify-center gap-2 opacity-40">
    {icon}
    <span className="text-[10px] font-bold uppercase tracking-widest">{text}</span>
  </div>
);

export default App;
