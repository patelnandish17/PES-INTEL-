import React, { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { 
  ArrowLeftRight, 
  Search, 
  ChevronRight, 
  Layout,
  X,
  Plus,
  ArrowRightCircle,
  HelpCircle
} from 'lucide-react';
import { useCompanyData } from '../hooks/useCompanyData';
import { COMPANY_FIELDS, COMPANY_SECTIONS } from '../constants/columns';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export const Compare = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { companies, loading } = useCompanyData();
  
  const [id1, setId1] = useState(searchParams.get('id1') || '');
  const [id2, setId2] = useState(searchParams.get('id2') || '');
  const [isSelecting1, setIsSelecting1] = useState(false);
  const [isSelecting2, setIsSelecting2] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const company1 = useMemo(() => companies.find(c => c.id === id1), [companies, id1]);
  const company2 = useMemo(() => companies.find(c => c.id === id2), [companies, id2]);

  const filteredSelection = useMemo(() => {
    return companies.filter(c => c.name.toLowerCase().includes(searchQuery.toLowerCase()));
  }, [companies, searchQuery]);

  const handleSelect = (id: string, slot: 1 | 2) => {
    if (slot === 1) {
      setId1(id);
      setIsSelecting1(false);
      setSearchParams(prev => {
        prev.set('id1', id);
        return prev;
      });
    } else {
      setId2(id);
      setIsSelecting2(false);
      setSearchParams(prev => {
        prev.set('id2', id);
        return prev;
      });
    }
    setSearchQuery('');
  };

  if (loading) return <div className="p-10 text-center font-bold">Synchronizing Comparative Data...</div>;

  const SelectionModal = ({ slot }: { slot: 1 | 2 }) => (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md"
    >
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl"
      >
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
           <h3 className="text-xl font-black uppercase tracking-tight">Select Company for slot {slot}</h3>
           <button onClick={() => { setIsSelecting1(false); setIsSelecting2(false); }} className="p-2 text-slate-400 hover:text-slate-900"><X size={24} /></button>
        </div>
        <div className="p-6 space-y-6">
           <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input 
                type="text" 
                autoFocus
                placeholder="Find company by name..." 
                className="w-full pl-12 pr-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-base focus:ring-4 focus:ring-blue-100 outline-none"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
           </div>
           <div className="max-h-[400px] overflow-y-auto space-y-2 pr-2 custom-scrollbar">
              {filteredSelection.map(c => (
                <button 
                  key={c.id} 
                  onClick={() => handleSelect(c.id, slot)}
                  className="w-full flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 transition-all text-left group"
                >
                  <img src={c.logo_url} className="w-12 h-12 rounded-lg object-cover" referrerPolicy="no-referrer" alt={c.name} />
                  <div>
                    <h4 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors uppercase tracking-tight">{c.name}</h4>
                    <p className="text-xs text-slate-400 font-bold uppercase">{c.category}</p>
                  </div>
                  <Plus className="ml-auto w-5 h-5 text-slate-300 group-hover:text-blue-600" />
                </button>
              ))}
           </div>
        </div>
      </motion.div>
    </motion.div>
  );

  return (
    <div className="p-4 md:p-8 space-y-10">
      <header className="max-w-4xl">
        <h1 className="text-3xl font-black tracking-tighter text-slate-900 flex items-center gap-3 uppercase">
           <ArrowLeftRight className="w-8 h-8 text-blue-600" /> 
           Comparison Studio
        </h1>
        <p className="mt-2 text-slate-500 font-medium">Head-to-head structural analysis across culture, learning, financials, and tech maturity.</p>
      </header>

      {/* Selectors */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sticky top-4 z-30 transition-all">
         {[1, 2].map((slot) => {
           const currentCompany = slot === 1 ? company1 : company2;
           const isSelecting = slot === 1 ? isSelecting1 : isSelecting2;
           const setIsSelecting = slot === 1 ? setIsSelecting1 : setIsSelecting2;

           return (
             <div key={slot} className="relative">
                {currentCompany ? (
                  <div className="bg-white p-6 rounded-3xl border-2 border-slate-200 shadow-sm flex items-center gap-6 group">
                     <img src={currentCompany.logo_url} alt={currentCompany.name} className="w-16 h-16 rounded-2xl object-cover" referrerPolicy="no-referrer" />
                     <div className="flex-1">
                        <h3 className="text-xl font-black text-slate-900 group-hover:text-blue-600 transition-colors uppercase tracking-tight">{currentCompany.name}</h3>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{currentCompany.category}</p>
                     </div>
                     <button 
                       onClick={() => setIsSelecting(true)}
                       className="p-2 border border-slate-100 rounded-lg text-slate-400 hover:text-blue-600 hover:border-blue-200 transition-all"
                     >
                       <Layout size={20} />
                     </button>
                  </div>
                ) : (
                  <button 
                    onClick={() => setIsSelecting(true)}
                    className="w-full bg-slate-50 border-2 border-dashed border-slate-300 p-8 rounded-3xl flex flex-col items-center justify-center gap-3 text-slate-400 hover:bg-white hover:border-blue-400 hover:text-blue-600 transition-all group"
                  >
                    <Plus size={32} className="transition-transform group-hover:rotate-90" />
                    <span className="font-bold uppercase tracking-widest text-xs">Add Company for slot {slot}</span>
                  </button>
                )}
             </div>
           );
         })}
         <div className="hidden md:flex absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white shadow-lg border border-slate-100 rounded-full items-center justify-center z-10">
            <span className="text-[10px] font-black italic">VS</span>
         </div>
      </div>

      <AnimatePresence>
         {(isSelecting1 || isSelecting2) && <SelectionModal slot={isSelecting1 ? 1 : 2} />}
      </AnimatePresence>

      {/* Comparison Grid */}
      {company1 && company2 ? (
        <div className="space-y-12">
          {COMPANY_SECTIONS.map((section) => (
            <motion.section 
              key={section.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden"
            >
              <div className="px-8 py-5 border-b border-slate-100 bg-slate-50/30 flex items-center justify-between">
                 <h2 className="text-lg font-black text-slate-900 uppercase tracking-tighter">{section.label}</h2>
                 <HelpCircle size={16} className="text-slate-300" />
              </div>
              
              <div className="divide-y divide-slate-50">
                 {COMPANY_FIELDS.filter(f => f.section === section.id).map((field) => (
                   <div key={String(field.key)} className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-0">
                      <div className="p-6 md:border-r border-slate-50 flex flex-col">
                         <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{field.label}</span>
                         <div className="text-sm font-bold text-slate-700 leading-relaxed">
                            {String(company1[field.key]) || 'N/A'}
                         </div>
                      </div>
                      <div className="p-6 bg-blue-50/10 flex flex-col">
                         <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 text-right md:text-left">{field.label}</span>
                         <div className="text-sm font-bold text-slate-700 leading-relaxed text-right md:text-left">
                            {String(company2[field.key]) || 'N/A'}
                         </div>
                      </div>
                   </div>
                 ))}
              </div>
            </motion.section>
          ))}
        </div>
      ) : (
        <div className="py-24 text-center space-y-6">
           <div className="bg-slate-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto border-2 border-dashed border-slate-200">
              <ArrowLeftRight size={40} className="text-slate-200" />
           </div>
           <div>
              <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">Select companies to begin analysis</h3>
              <p className="text-slate-500 max-w-sm mx-auto mt-2">Pick two companies from the index to see their intelligence mapping side-by-side.</p>
           </div>
        </div>
      )}
    </div>
  );
};
