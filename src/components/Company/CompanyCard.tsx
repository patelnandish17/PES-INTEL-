import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, 
  MapPin, 
  TrendingUp, 
  DollarSign, 
  Star,
  ChevronRight,
  ShieldCheck,
  Building2,
  Zap,
  Globe
} from 'lucide-react';
import { Company } from '../../types/company';
import { cn, getRatingColor } from '../../lib/utils';
import { motion } from 'motion/react';

interface CompanyCardProps {
  company: Company;
  key?: string | number;
}

export const CompanyCard = ({ company }: CompanyCardProps) => {
  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="bg-white rounded-[1.5rem] border border-slate-200/60 shadow-[0_2px_4px_rgba(0,0,0,0.02)] overflow-hidden flex flex-col h-full group hover:shadow-[0_20px_40px_rgba(0,0,0,0.05)] hover:border-brand-200 transition-all"
    >
      {/* Visual Header */}
      <div className="h-2 relative bg-gradient-to-r from-brand-500 to-indigo-600" />
      
      <div className="p-6 flex-1 space-y-6">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="relative">
              <img 
                src={company.logo_url} 
                alt={company.name} 
                className="w-14 h-14 rounded-2xl object-cover bg-slate-50 ring-1 ring-slate-100 group-hover:ring-brand-400 transition-all p-0.5 shadow-sm"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-1 shadow-sm border border-slate-50">
                <ShieldCheck className="w-3 h-3 text-brand-600" />
              </div>
            </div>
            <div className="min-w-0">
              <h3 className="text-base font-black text-slate-900 group-hover:text-brand-600 transition-colors uppercase tracking-tight truncate leading-none">
                {company.name}
              </h3>
              <p className="text-[10px] font-black text-slate-400 mt-1 uppercase tracking-widest">{company.category}</p>
            </div>
          </div>
          <div className="text-right">
             <div className="flex items-center gap-1">
                <span className={cn("text-xs font-black", getRatingColor(company.glassdoor_rating))}>{company.glassdoor_rating.toFixed(1)}</span>
                <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
             </div>
             <p className="text-[8px] font-black text-slate-300 uppercase tracking-widest mt-0.5">Dossier Rating</p>
          </div>
        </div>

        {/* Analytics Breakdown */}
        <div className="grid grid-cols-2 gap-4">
           <div className="bg-slate-50/50 p-3 rounded-xl border border-slate-100/50">
              <div className="flex items-center gap-1.5 mb-1">
                 <Users size={12} className="text-slate-400" />
                 <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Headcount</span>
              </div>
              <p className="text-xs font-bold text-slate-700">{company.employee_size}</p>
           </div>
           <div className="bg-slate-50/50 p-3 rounded-xl border border-slate-100/50">
              <div className="flex items-center gap-1.5 mb-1">
                 <Zap size={12} className="text-orange-500" />
                 <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Velocity</span>
              </div>
              <p className="text-xs font-bold text-slate-700">{company.hiring_velocity}</p>
           </div>
        </div>

        <div className="space-y-2">
           <div className="flex items-center gap-1.5">
              <Globe size={12} className="text-slate-400" />
              <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Core Sectors</span>
           </div>
           <div className="flex flex-wrap gap-1.5">
              {company.focus_sectors.split(',').slice(0, 2).map((s, i) => (
                <span key={i} className="px-2 py-0.5 bg-brand-50/50 text-brand-700 rounded text-[9px] font-black uppercase tracking-tight border border-brand-100/50">
                  {s.trim()}
                </span>
              ))}
              {company.focus_sectors.split(',').length > 2 && (
                <span className="text-[9px] font-bold text-slate-300">+{company.focus_sectors.split(',').length - 2} more</span>
              )}
           </div>
        </div>
      </div>

      <div className="px-6 py-4 bg-slate-50/50 border-t border-slate-100/50 flex items-center justify-between">
         <div className="flex items-center gap-1">
            <DollarSign size={10} className="text-emerald-500" />
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{company.annual_revenue}</span>
         </div>
         <Link 
           to={`/company/${company.id}`}
           className="bg-white px-4 py-1.5 rounded-lg border border-slate-200 text-[10px] font-black text-slate-600 uppercase tracking-widest hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all shadow-sm flex items-center gap-2 group/btn"
         >
           Access Intel <ChevronRight size={14} className="group-hover/btn:translate-x-0.5 transition-transform" />
         </Link>
      </div>
    </motion.div>
  );
};
