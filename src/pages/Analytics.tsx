import React, { useMemo } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell,
  LineChart,
  Line
} from 'recharts';
import { 
  BarChart3, 
  PieChart as PieChartIcon, 
  TrendingUp, 
  Building2, 
  Users,
  Target,
  Zap,
  LayoutGrid
} from 'lucide-react';
import { useCompanyData } from '../hooks/useCompanyData';
import { cn } from '../lib/utils';

const COLORS = ['#2563eb', '#10b981', '#f59e0b', '#6366f1', '#ec4899', '#8b5cf6'];

export const Analytics = () => {
  const { companies, loading } = useCompanyData();

  const categoryData = useMemo(() => {
    const counts: Record<string, number> = {};
    companies.forEach(c => {
      counts[c.category] = (counts[c.category] || 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [companies]);

  const velocityData = useMemo(() => {
    const counts: Record<string, number> = {};
    companies.forEach(c => {
      counts[c.hiring_velocity] = (counts[c.hiring_velocity] || 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [companies]);

  const profitabilityData = useMemo(() => {
    const counts: Record<string, number> = {};
    companies.forEach(c => {
      counts[c.profitability_status] = (counts[c.profitability_status] || 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [companies]);

  const employeeSizeData = useMemo(() => {
    const counts: Record<string, number> = {};
    companies.forEach(c => {
      counts[c.employee_size] = (counts[c.employee_size] || 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [companies]);

  if (loading) return <div className="p-10 text-center font-bold">Aggregating Global Intelligence Analytics...</div>;

  const CustomCard = ({ title, icon: Icon, children, className }: any) => (
    <div className={cn("bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col h-full", className)}>
      <div className="flex items-center gap-3 mb-8">
        <div className="p-2 bg-slate-50 rounded-xl text-blue-600 shadow-sm border border-slate-100">
          <Icon size={18} />
        </div>
        <h3 className="text-sm font-black text-slate-900 uppercase tracking-tight">{title}</h3>
      </div>
      <div className="flex-1 w-full min-h-[300px]">
        {children}
      </div>
    </div>
  );

  return (
    <div className="p-4 md:p-8 space-y-10">
      <header className="max-w-4xl">
        <h1 className="text-3xl font-black tracking-tighter text-slate-900 uppercase flex items-center gap-3">
           <BarChart3 className="w-8 h-8 text-blue-600" /> 
           Analytical Insights
        </h1>
        <p className="mt-2 text-slate-500 font-medium">Deep-dive structural trends across the indexed corporate landscape.</p>
      </header>

      {/* Grid Dashboards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         <CustomCard title="Company Distribution by Category" icon={LayoutGrid}>
            <ResponsiveContainer width="100%" height="100%">
               <BarChart data={categoryData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                  <XAxis type="number" fontSize={10} fontWeight="bold" stroke="#94a3b8" />
                  <YAxis dataKey="name" type="category" width={140} fontSize={10} fontWeight="bold" stroke="#475569" />
                  <Tooltip 
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: '12px' }}
                    cursor={{ fill: '#f8fafc' }}
                  />
                  <Bar dataKey="value" fill="#2563eb" radius={[0, 8, 8, 0]} />
               </BarChart>
            </ResponsiveContainer>
         </CustomCard>

         <CustomCard title="Hiring Velocity Spectrum" icon={TrendingUp}>
            <ResponsiveContainer width="100%" height="100%">
               <PieChart>
                  <Pie
                    data={velocityData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {velocityData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: '12px' }}
                  />
               </PieChart>
            </ResponsiveContainer>
         </CustomCard>

         <CustomCard title="Profitability Landscape" icon={Zap}>
            <ResponsiveContainer width="100%" height="100%">
               <PieChart>
                  <Pie
                    data={profitabilityData}
                    cx="50%"
                    cy="50%"
                    paddingAngle={5}
                    dataKey="value"
                    label
                  >
                    {profitabilityData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.name === 'Profitable' ? '#10b981' : '#94a3b8'} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: '12px' }}
                  />
               </PieChart>
            </ResponsiveContainer>
         </CustomCard>

         <CustomCard title="Workforce Scale Breakdown" icon={Users}>
            <ResponsiveContainer width="100%" height="100%">
               <BarChart data={employeeSizeData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" fontSize={10} fontWeight="bold" stroke="#94a3b8" />
                  <YAxis fontSize={10} fontWeight="bold" stroke="#94a3b8" />
                  <Tooltip 
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: '12px' }}
                  />
                  <Bar dataKey="value" fill="#6366f1" radius={[8, 8, 0, 0]} />
               </BarChart>
            </ResponsiveContainer>
         </CustomCard>
      </div>

      <div className="bg-slate-900 p-10 rounded-[3rem] text-white space-y-8 relative overflow-hidden">
         <div className="relative z-10">
            <h2 className="text-3xl font-black uppercase tracking-tighter mb-2">Carrier Signal Correlation</h2>
            <p className="text-slate-400 max-w-lg mb-10">Analyzing the relationship between brand value, tech adoption, and long-term career outcome stability for campus recruits.</p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
               <div className="space-y-1">
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Stability Index</p>
                  <p className="text-2xl font-black text-emerald-400">0.84</p>
               </div>
               <div className="space-y-1">
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Growth Delta</p>
                  <p className="text-2xl font-black text-blue-400">+12%</p>
               </div>
               <div className="space-y-1">
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Retention Avg.</p>
                  <p className="text-2xl font-black text-purple-400">4.2Y</p>
               </div>
               <div className="space-y-1">
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Innovation Rating</p>
                  <p className="text-2xl font-black text-orange-400">High</p>
               </div>
            </div>
         </div>
         <div className="absolute right-0 bottom-0 opacity-10 blur-xl">
            <BarChart3 size={400} />
         </div>
      </div>
    </div>
  );
};
