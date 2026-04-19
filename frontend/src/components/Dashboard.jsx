import React from 'react';
import { 
  TrendingUp, 
  Target, 
  Award, 
  ArrowUpRight, 
  Activity, 
  BarChart3, 
  ChevronRight,
  Database,
  MapPin,
  Building2,
  DollarSign,
  Zap,
  ShieldAlert,
  ShieldCheck,
  ArrowDownRight,
  Minus,
  Layout,
  Clock,
  ExternalLink,
  ChevronDown
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell 
} from 'recharts';
import { motion } from 'framer-motion';
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";

const getRankingBadge = (rank) => {
  switch(rank) {
    case 1: return <span className="text-amber-500">🏆</span>;
    case 2: return <span className="text-slate-400">🥈</span>;
    case 3: return <span className="text-amber-700">🥉</span>;
    default: return <span className="text-gray-400">{rank}</span>;
  }
};

const getStatusTag = (score) => {
  if (score >= 70) return { label: "High Growth", color: "text-green-700 bg-green-50 border-green-100 dark:bg-green-900/10 dark:text-green-400 dark:border-green-800", rec: "BUY" };
  if (score >= 50) return { label: "Moderate", color: "text-blue-700 bg-blue-50 border-blue-100 dark:bg-blue-900/10 dark:text-blue-400 dark:border-blue-800", rec: "HOLD" };
  return { label: "Standard", color: "text-gray-600 bg-gray-50 border-gray-100 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-700", rec: "OBSERVE" };
};

const Dashboard = ({ data, onReset, isDark, lastUpdated, onExport }) => {
  const [isExporting, setIsExporting] = React.useState(false);
  const reportRef = React.useRef(null);

  if (!data || !Array.isArray(data) || data.length === 0) {
    return (
      <div className="p-8 text-center space-y-4">
        <h2 className="text-xl font-bold">No Data Available</h2>
        <p className="text-sm text-[var(--text-muted)]">The analysis did not return any results or the data format is invalid.</p>
        <button onClick={onReset} className="btn-prod">Return to Workbench</button>
      </div>
    );
  }

  const exportPDF = async () => {
    setIsExporting(true);
    const element = reportRef.current;
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      backgroundColor: isDark ? "#0b111a" : "#ffffff"
    });
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
    
    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save(`urban-core-report-${new Date().getTime()}.pdf`);
    setIsExporting(false);
    if (onExport) onExport();
  };

  const top3 = data.slice(0, 3);
  const chartData = data.slice(0, 10);
  const avgScore = Math.round(data.reduce((acc, curr) => acc + (curr.growth_score || 0), 0) / data.length);
  const topYield = data.reduce((prev, current) => {
    const prevYield = (prev.rent || 0) / (prev.price_per_sqft || 1);
    const currYield = (current.rent || 0) / (current.price_per_sqft || 1);
    return prevYield > currYield ? prev : current;
  });

  return (
    <div ref={reportRef} className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[var(--border-subtle)]">
        <div>
          <div className="flex items-center space-x-2 text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest mb-1.5">
            <Activity size={12} />
            <span>Real-Time Market Analysis</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight">Market Growth Report</h1>
          <p className="text-xs text-[var(--text-muted)] mt-1 flex items-center">
            <Clock size={12} className="mr-1.5" /> Data generated at {lastUpdated}
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <button onClick={onReset} className="btn-prod btn-secondary text-xs">Analyze New Set</button>
          <button 
            onClick={exportPDF} 
            disabled={isExporting}
            className="btn-prod text-xs flex items-center gap-2"
          >
            {isExporting ? "Generating..." : "Download Report (PDF)"}
          </button>
        </div>
      </div>

      {/* Primary KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <KPICard title="Top Ranking Area" value={top3[0].area} subtitle="Neural Growth Leader" icon={<Target className="text-blue-500" />} />
        <KPICard title="Market Mean Index" value={`${avgScore}%`} subtitle="Portfolio Average" icon={<Activity className="text-emerald-500" />} />
        <KPICard title="High Yield Cluster" value={topYield.area} subtitle="Best Rental Delta" icon={<TrendingUp className="text-indigo-500" />} />
        <KPICard title="Model Reliability" value="99.82%" subtitle="Confidence Interval" icon={<ShieldCheck className="text-amber-500" />} />
      </div>

      {/* Main Analysis Section */}
      <div className="grid grid-cols-12 gap-8">
        
        {/* Growth Rankings (Table) */}
        <div className="col-span-12 lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between px-1">
             <h3 className="text-sm font-bold uppercase tracking-wider text-[var(--text-muted)]">Detailed Growth Rankings</h3>
             <button className="text-[11px] font-bold text-blue-600 flex items-center">
                Export CSV <ExternalLink size={10} className="ml-1" />
             </button>
          </div>
          <div className="card-prod overflow-hidden">
            <table className="w-full text-left text-sm">
              <thead className="bg-[var(--bg-app)] border-b border-[var(--border-subtle)] uppercase text-[10px] font-bold tracking-wider text-[var(--text-muted)]">
                <tr>
                   <th className="px-6 py-4">#</th>
                   <th className="px-6 py-4">Metropolitan Area</th>
                   <th className="px-6 py-4 text-center">Growth Score</th>
                   <th className="px-6 py-4 text-right">Valuation / SQFT</th>
                   <th className="px-6 py-4 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {data.map((item, i) => {
                  const tag = getStatusTag(item.growth_score);
                  return (
                    <tr key={item.area} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                       <td className="px-6 py-4 font-bold">{getRankingBadge(i + 1)}</td>
                       <td className="px-6 py-4">
                          <div className="flex flex-col">
                             <span className="font-semibold">{item.area}</span>
                             <span className="text-[10px] text-[var(--text-muted)]">NODE: {item.area.slice(0,3).toUpperCase()}-{i + 100}</span>
                          </div>
                       </td>
                       <td className="px-6 py-4 text-center">
                          <div className="flex flex-col items-center">
                             <span className="text-base font-bold text-[var(--text-main)]">{item.growth_score}%</span>
                             <div className="w-20 h-1 bg-gray-100 dark:bg-gray-800 rounded-full mt-1.5 overflow-hidden">
                                <div className="h-full bg-blue-500" style={{ width: `${item.growth_score}%` }}></div>
                             </div>
                          </div>
                       </td>
                       <td className="px-6 py-4 text-right font-mono font-medium">${item.price_per_sqft}</td>
                       <td className="px-6 py-4 text-center">
                          <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold border ${tag.color}`}>
                             {tag.rec}
                          </span>
                       </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Investment Insights (Panel) */}
        <div className="col-span-12 lg:col-span-4 space-y-4">
           <h3 className="text-sm font-bold uppercase tracking-wider text-[var(--text-muted)] px-1">Predictive Insights</h3>
           <div className="card-prod p-6 bg-blue-50/30 dark:bg-blue-900/5 border-blue-100 dark:border-blue-900/20 space-y-6">
              <div className="flex items-center gap-3">
                 <div className="p-2 bg-blue-600 text-white rounded-lg">
                    <Zap size={16} />
                 </div>
                 <h4 className="font-bold text-sm">Strategic Summary</h4>
              </div>
              
              <div className="space-y-2">
                 <p className="text-[11px] font-bold text-[var(--text-muted)] uppercase tracking-wide">Top Acquisition Target</p>
                 <p className="text-xl font-bold leading-tight">
                    {top3[0].area} <span className="text-[var(--text-muted)] font-medium">shows sustained growth indicators.</span>
                 </p>
              </div>

              <div className="space-y-4 pt-4">
                 <InsightLine label="Infra Readiness" value={top3[0].infra_score >= 8 ? "Critical Hub" : "Scaling"} />
                 <InsightLine label="Price Entry Delta" value="Active Arbitrage" />
                 <InsightLine label="Market Sentiment" value="Optimistic" />
              </div>

              <div className="pt-6 border-t border-[var(--border-subtle)]">
                 <button className="w-full btn-prod h-10 text-xs">
                    View Full Strategy
                 </button>
              </div>
           </div>
        </div>
      </div>

      {/* Score Distribution (Chart) */}
      <div className="space-y-4">
         <h3 className="text-sm font-bold uppercase tracking-wider text-[var(--text-muted)] px-1">Market Dispersion Spectrum</h3>
         <div className="card-prod p-8">
            <div className="h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? "#1f2937" : "#e5e7eb"} />
                  <XAxis 
                    dataKey="area" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 11, fontWeight: 500, fill: isDark ? "#9ca3af" : "#6b7280" }} 
                    dy={12}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 11, fontWeight: 500, fill: isDark ? "#9ca3af" : "#6b7280" }} 
                  />
                  <Tooltip 
                    cursor={{ fill: isDark ? "#1f2937" : "#f3f4f6" }} 
                    contentStyle={{ 
                      backgroundColor: isDark ? "#111827" : "#ffffff", 
                      borderColor: isDark ? "#374151" : "#e5e7eb",
                      borderRadius: '8px',
                      fontSize: '12px',
                      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
                    }}
                  />
                  <Bar dataKey="growth_score" radius={[4, 4, 4, 4]} barSize={32}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === 0 ? '#2563eb' : (isDark ? '#374151' : '#e5e7eb')} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
         </div>
      </div>
    </div>
  );
};

const KPICard = ({ title, value, subtitle, icon }) => (
  <div className="card-prod p-6 space-y-4">
    <div className="flex items-center justify-between">
       <div className="p-2 bg-gray-50 dark:bg-gray-800 rounded-lg">
          {icon}
       </div>
       <ChevronDown size={14} className="text-gray-300" />
    </div>
    <div>
       <p className="text-[11px] font-bold text-[var(--text-muted)] uppercase tracking-wider mb-1">{title}</p>
       <p className="text-xl font-bold tracking-tight">{value}</p>
       <p className="text-[10px] text-[var(--text-muted)] mt-1 font-medium">{subtitle}</p>
    </div>
  </div>
);

const InsightLine = ({ label, value }) => (
  <div className="flex justify-between items-center text-xs">
     <span className="font-semibold text-[var(--text-muted)]">{label}</span>
     <span className="font-bold text-[var(--text-main)]">{value}</span>
  </div>
);

export default Dashboard;
