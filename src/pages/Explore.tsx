import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Filter, 
  LayoutGrid, 
  List, 
  ArrowRight
} from 'lucide-react';
import { useCompanyData } from '../hooks/useCompanyData';
import { CompanyCard } from '../components/Company/CompanyCard';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';

export const Explore = () => {
  const { companies, loading } = useCompanyData();
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Tech Giant', 'Product Company', 'Service Company', 'Startup', 'Scale-up'];

  const filteredCompanies = useMemo(() => {
    return companies.filter(company => {
      const matchesSearch = company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          company.focus_sectors.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = activeCategory === 'All' || company.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [companies, searchTerm, activeCategory]);

  if (loading) {
    return (
      <div className="space-y-10 animate-pulse">
        <div className="h-12 bg-slate-100 rounded-2xl w-full" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           {[1, 2, 3, 4, 5, 6].map(i => <div key={i} className="h-80 bg-slate-50 rounded-[2rem]" />)}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-10 max-w-[1400px] mx-auto">
      {/* Search & Filter Command Panel */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
           <div>
              <h1 className="text-3xl font-black text-slate-900 uppercase tracking-tight">Market <span className="text-brand-600">Explorer</span></h1>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] mt-1 italic">Scan Intelligence Database // {filteredCompanies.length} Active Nodes</p>
           </div>
           
           <div className="flex items-center gap-3">
              <div className="bg-white border border-slate-200 rounded-xl p-1 flex items-center shadow-sm">
                 <button 
                   onClick={() => setViewMode('grid')}
                   className={cn("p-2 rounded-lg transition-all", viewMode === 'grid' ? "bg-slate-900 text-white shadow-md" : "text-slate-400 hover:text-slate-600")}
                 >
                   <LayoutGrid size={18} />
                 </button>
                 <button 
                   onClick={() => setViewMode('list')}
                   className={cn("p-2 rounded-lg transition-all", viewMode === 'list' ? "bg-slate-900 text-white shadow-md" : "text-slate-400 hover:text-slate-600")}
                 >
                   <List size={18} />
                 </button>
              </div>
           </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
           {/* Search Input */}
           <div className="lg:col-span-4 relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand-600 transition-colors" size={18} />
              <input 
                type="text" 
                placeholder="PROMPT ARCHIVE SEARCH..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-[1.25rem] text-[11px] font-black uppercase tracking-widest outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-50 transition-all placeholder:text-slate-300"
              />
           </div>

           {/* Quick Filters */}
           <div className="lg:col-span-8 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-2 bg-slate-100 rounded-xl text-[10px] font-black text-slate-400 uppercase tracking-widest whitespace-nowrap">
                 <Filter size={14} /> Category
              </div>
              <div className="flex flex-wrap gap-2">
                 {categories.map(cat => (
                   <button
                     key={cat}
                     onClick={() => setActiveCategory(cat)}
                     className={cn(
                       "px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all",
                       activeCategory === cat 
                         ? "bg-brand-600 text-white border-brand-600 shadow-lg shadow-brand-500/10" 
                         : "bg-white text-slate-500 border-slate-200 hover:border-slate-300"
                     )}
                   >
                     {cat}
                   </button>
                 ))}
              </div>
           </div>
        </div>
      </section>

      {/* Matrix Display */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
           <AnimatePresence mode="popLayout">
             {filteredCompanies.map((company) => (
               <CompanyCard key={company.id} company={company} />
             ))}
           </AnimatePresence>
        </div>
      ) : (
        <div className="bg-white rounded-[2rem] border border-slate-200 overflow-hidden shadow-sm">
           <div className="overflow-x-auto custom-scrollbar">
              <table className="w-full text-left border-collapse">
                 <thead>
                    <tr className="bg-slate-50/80 border-b border-slate-200">
                       <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Entity Intel</th>
                       <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Market Cluster</th>
                       <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Hiring Velo</th>
                       <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Digital Footprint</th>
                       <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Action</th>
                    </tr>
                 </thead>
                 <tbody>
                    {filteredCompanies.map((company) => (
                      <tr key={company.id} className="group hover:bg-slate-50/50 transition-colors border-b border-slate-100 last:border-0">
                         <td className="px-8 py-6">
                            <div className="flex items-center gap-4">
                               <img src={company.logo_url} className="w-10 h-10 rounded-lg object-cover ring-1 ring-slate-100" referrerPolicy="no-referrer" />
                               <div>
                                  <div className="text-xs font-black text-slate-900 uppercase tracking-tight">{company.name}</div>
                                  <div className="text-[10px] text-slate-400 font-bold uppercase mt-1">{company.employee_size} Nodes</div>
                               </div>
                            </div>
                         </td>
                         <td className="px-6 py-6">
                            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest bg-slate-100 px-2 py-1 rounded">
                               {company.category}
                            </span>
                         </td>
                         <td className="px-6 py-6 font-mono text-xs text-center">
                            <div className={cn(
                              "inline-block px-3 py-1 rounded-full text-[9px] font-black uppercase italic tracking-tighter",
                              company.hiring_velocity === 'Aggressive' ? "bg-emerald-50 text-emerald-600" : "bg-slate-50 text-slate-400"
                            )}>
                               {company.hiring_velocity} / 10
                            </div>
                         </td>
                         <td className="px-6 py-6">
                            <div className="flex items-center gap-3">
                               <div className="flex items-center gap-1">
                                  <span className="text-[10px] font-black text-slate-400">GD</span>
                                  <span className="text-[10px] font-black text-slate-900">{company.glassdoor_rating}</span>
                               </div>
                               <div className="w-px h-3 bg-slate-200" />
                               <div className="flex items-center gap-1">
                                  <span className="text-[10px] font-black text-slate-400">ID</span>
                                  <span className="text-[10px] font-black text-slate-900">{company.indeed_rating}</span>
                               </div>
                            </div>
                         </td>
                         <td className="px-8 py-6 text-right">
                            <Link to={`/company/${company.id}`} className="inline-flex items-center gap-2 text-[10px] font-black text-brand-600 uppercase tracking-widest hover:text-brand-700">
                               Access Intel <ArrowRight size={14} />
                            </Link>
                         </td>
                      </tr>
                    ))}
                 </tbody>
              </table>
           </div>
        </div>
      )}

      {/* Empty State */}
      {filteredCompanies.length === 0 && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="py-24 text-center space-y-6"
        >
          <div className="w-20 h-20 bg-slate-100 rounded-[2rem] flex items-center justify-center mx-auto text-slate-300">
             <Search size={40} />
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">Zero Matches Logged</h3>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-2">Check prompt syntax or reset filter matrix</p>
          </div>
          <button 
            onClick={() => { setSearchTerm(''); setActiveCategory('All'); }}
            className="px-6 py-3 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-slate-900/10"
          >
            Reset Command Matrix
          </button>
        </motion.div>
      )}
    </div>
  );
};
