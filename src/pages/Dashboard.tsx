import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import { 
  Building2, 
  TrendingUp, 
  Zap, 
  Rocket, 
  ChevronRight,
  Target,
  ArrowUpRight,
  ShieldCheck,
  Activity,
  Globe,
  Database,
  ArrowRight
} from 'lucide-react';
import { useCompanyData } from '../hooks/useCompanyData';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';

export const Dashboard = () => {
  const { companies, loading } = useCompanyData();

  const stats = useMemo(() => {
    const total = companies.length;
    const profitable = companies.filter(c => c.profitability_status === 'Profitable').length;
    const aggressive = companies.filter(c => c.hiring_velocity === 'Aggressive').length;
    const techGiants = companies.filter(c => c.category === 'Tech Giant').length;
    return { total, profitable, aggressive, techGiants };
  }, [companies]);

  if (loading) {
    return (
      <div className="space-y-10 animate-pulse">
        <div className="h-8 w-64 bg-slate-200 rounded-lg" />
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map(i => <div key={i} className="h-28 bg-slate-100 rounded-2xl" />)}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           <div className="lg:col-span-2 h-96 bg-slate-50 rounded-[2rem]" />
           <div className="h-96 bg-slate-50 rounded-[2rem]" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      {/* Welcome & Command Header */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">System.Ready // Node_SRM_2026</span>
          </div>
          <h1 className="text-4xl font-black tracking-tight text-slate-900 sm:text-5xl uppercase">
            PLACEMENT <span className="text-brand-600">COMMAND</span>
          </h1>
          <p className="mt-2 text-slate-500 font-medium max-w-xl">
            Real-time intelligence mapping across 163 structural vectors. Navigate the campus hiring landscape with precision.
          </p>
        </div>
        <Link to="/explore" className="bg-slate-900 text-white px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-widest flex items-center gap-2 hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/10">
          Open Explorer <ChevronRight size={16} />
        </Link>
      </section>

      {/* Key Intel Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {[
          { label: 'Intelligence Base', val: stats.total, unit: 'Nodes', icon: Database, color: 'text-brand-600', bg: 'bg-brand-50' },
          { label: 'High Velocity', val: stats.aggressive, unit: 'Hiring', icon: Activity, color: 'text-orange-600', bg: 'bg-orange-50' },
          { label: 'Economic Stability', val: stats.profitable, unit: 'EBITDA+', icon: ShieldCheck, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: 'Tech Giants', icon: Globe, val: stats.techGiants, unit: 'Market Cap', color: 'text-indigo-600', bg: 'bg-indigo-50' }
        ].map((stat, i) => (
          <div key={i} className="intelligence-card p-6 bg-white flex flex-col group relative overflow-hidden">
            <div className="absolute top-0 right-0 p-3 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
              <stat.icon size={80} />
            </div>
            <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center mb-4", stat.bg, stat.color)}>
              <stat.icon size={20} strokeWidth={2.5} />
            </div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
            <div className="flex items-baseline gap-1.5">
              <span className="text-3xl font-black tracking-tighter text-slate-900">{stat.val}</span>
              <span className="text-[10px] font-bold text-slate-400 uppercase">{stat.unit}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Market Matrix */}
        <div className="lg:col-span-2 space-y-6">
          <div className="intelligence-card bg-white p-8 group">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight flex items-center gap-2">
                  <Activity className="w-5 h-5 text-brand-600" /> Hiring Momentum
                </h3>
                <p className="text-xs text-slate-400 font-bold uppercase mt-1">Cross-Sector Velocity Trend</p>
              </div>
              <Link to="/analytics" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-brand-50 hover:text-brand-600 transition-all">
                <ArrowUpRight size={18} />
              </Link>
            </div>
            
            <div className="h-64 flex items-end justify-between gap-2 px-2">
               {[60, 40, 85, 30, 95, 55, 70, 45, 80, 50, 65, 88].map((h, i) => (
                 <div key={i} className="flex-1 group/bar relative">
                    <motion.div 
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      className={cn(
                        "w-full rounded-t-lg transition-all cursor-pointer",
                        i === 4 ? "bg-brand-500" : "bg-slate-100 group-hover/bar:bg-brand-200"
                      )}
                    />
                    {i === 4 && (
                      <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] font-black px-2 py-1 rounded shadow-lg">
                        PEAK
                      </div>
                    )}
                 </div>
               ))}
            </div>
            <div className="flex justify-between mt-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest pt-4 border-t border-slate-50">
               <span>Q2-2025</span>
               <span className="text-brand-600">Active Cycle</span>
               <span>Q1-2026</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <Link to="/compare" className="intelligence-card p-8 bg-brand-600 text-white group hover:bg-brand-700 relative overflow-hidden">
                <div className="relative z-10">
                  <div className="text-brand-200 uppercase text-[10px] font-black tracking-widest mb-2 italic">Utility Engine</div>
                  <h3 className="text-2xl font-black tracking-tight uppercase leading-tight mb-4">
                    Company <br/> Benchmarking
                  </h3>
                  <p className="text-brand-100 text-xs font-medium leading-relaxed mb-6">
                    Run head-to-head analysis on 160+ vectors. Compare ESOPs, Culture, and Tech stack.
                  </p>
                  <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest">
                    Launch Studio <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
                <Target className="absolute -right-10 -bottom-10 w-48 h-48 text-white/10 group-hover:scale-110 transition-transform duration-700" />
             </Link>

             <div className="intelligence-card p-8 bg-slate-900 text-white relative overflow-hidden group">
                <div className="relative z-10">
                  <div className="text-slate-500 uppercase text-[10px] font-black tracking-widest mb-2 italic">Skill Matrix</div>
                  <h3 className="text-2xl font-black tracking-tight uppercase leading-tight mb-4">
                    Relevance <br/> Indexer
                  </h3>
                  <p className="text-slate-400 text-xs font-medium leading-relaxed mb-6">
                    Identify skill gaps and target companies based on your technical repertoire.
                  </p>
                  <Link to="/skill-mapping" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest hover:text-brand-400 transition-colors">
                    Execute Mapping <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
                <Zap className="absolute -right-8 -top-8 w-40 h-40 text-brand-500/10 group-hover:rotate-12 transition-transform duration-700" />
             </div>
          </div>
        </div>

        {/* Intelligence Stream */}
        <aside className="space-y-6">
           <div className="intelligence-card p-6 bg-white h-full flex flex-col">
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-50">
                 <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">Global Dossier</h3>
                 <span className="text-[9px] font-black text-brand-600 bg-brand-50 px-2 py-0.5 rounded uppercase">Real-Time</span>
              </div>
              
              <div className="space-y-6 flex-1 overflow-y-auto custom-scrollbar pr-1">
                 {companies.slice(0, 5).map((comp, idx) => (
                   <Link key={comp.id} to={`/company/${comp.id}`} className="flex items-start gap-4 group">
                      <div className="relative">
                        <img 
                          src={comp.logo_url} 
                          alt={comp.name} 
                          className="w-10 h-10 rounded-lg object-cover ring-1 ring-slate-100 group-hover:ring-brand-400 transition-all"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-white rounded-full flex items-center justify-center shadow-sm border border-slate-100">
                           <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                         <h4 className="text-xs font-black text-slate-900 group-hover:text-brand-600 transition-colors uppercase truncate tracking-tight">{comp.name}</h4>
                         <p className="text-[10px] text-slate-400 font-bold uppercase mt-0.5">{comp.category}</p>
                         <div className="mt-2 flex items-center gap-2">
                            <span className="text-[8px] font-black text-brand-600 bg-brand-50 rounded px-1.5 py-0.5 uppercase tracking-tighter italic">
                               {comp.hiring_velocity} Velo
                            </span>
                            <span className="text-[8px] font-black text-slate-400 uppercase tracking-tighter">
                               {comp.employee_size}
                            </span>
                         </div>
                      </div>
                   </Link>
                 ))}
              </div>

              <div className="mt-8 pt-6 border-t border-slate-50">
                 <Link to="/explore" className="w-full py-3 bg-slate-50 rounded-xl flex items-center justify-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest hover:bg-brand-50 hover:text-brand-600 transition-all">
                    View Full Inventory <ChevronRight size={14} />
                 </Link>
              </div>
           </div>
        </aside>
      </div>
    </div>
  );
};
