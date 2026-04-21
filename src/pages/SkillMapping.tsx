import React, { useState, useMemo } from 'react';
import { 
  Target, 
  Search, 
  Plus, 
  X, 
  CheckCircle2, 
  TrendingUp, 
  Zap, 
  Rocket, 
  ArrowRight,
  Database,
  Layers,
  ChevronRight
} from 'lucide-react';
import { useCompanyData } from '../hooks/useCompanyData';
import { cn } from '../lib/utils';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';

const COMMON_SKILLS = [
  'React', 'TypeScript', 'Node.js', 'Python', 'AWS', 'Docker', 'Kubernetes', 
  'GraphQL', 'Postgres', 'Rust', 'Go', 'PyTorch', 'TensorFlow', 'LLMs', 
  'System Design', 'Microservices', 'Cybersecurity', 'Cloud Native'
];

export const SkillMapping = () => {
  const { companies, loading } = useCompanyData();
  const [userSkills, setUserSkills] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState('');

  const addSkill = (skill: string) => {
    const s = skill.trim();
    if (s && !userSkills.includes(s)) {
      setUserSkills([...userSkills, s]);
    }
    setInputValue('');
  };

  const removeSkill = (skill: string) => {
    setUserSkills(userSkills.filter(s => s !== skill));
  };

  const matches = useMemo(() => {
    if (userSkills.length === 0) return [];

    return companies.map(company => {
      const companySkills = company.tech_stack.split(',').map(s => s.trim().toLowerCase());
      const intersection = userSkills.filter(s => companySkills.includes(s.toLowerCase()));
      const score = (intersection.length / companySkills.length) * 100;
      
      return {
        company,
        intersection,
        score: Math.min(score * 2.5, 100), // Weighted score for visibility
        fit: score > 50 ? 'High' : score > 20 ? 'Medium' : 'Low'
      };
    }).filter(m => m.intersection.length > 0)
      .sort((a, b) => b.score - a.score);
  }, [companies, userSkills]);

  return (
    <div className="space-y-10 max-w-5xl mx-auto">
      {/* Engine Header */}
      <section className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-50 text-brand-600 rounded-full border border-brand-100">
           <Zap size={14} className="animate-pulse" />
           <span className="text-[10px] font-black uppercase tracking-widest">Relevance_Engine // v2.0</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter uppercase leading-none">
          Skill <span className="text-brand-600">Calibration</span>
        </h1>
        <p className="text-slate-500 font-medium max-w-xl mx-auto">
           Project your technical repertoire against the global intelligence matrix to identify high-affinity hiring nodes.
        </p>
      </section>

      {/* Input Terminal */}
      <div className="intelligence-card bg-white p-8 md:p-10 space-y-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-slate-50 -mr-32 -mt-32 rounded-full pointer-events-none" />
        
        <div className="relative z-10 space-y-6">
           <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand-600 transition-colors" size={18} />
                <input 
                  type="text" 
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && addSkill(inputValue)}
                  placeholder="INJECT TECHNICAL VECTOR (E.G. RUST, K8S)..."
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-[11px] font-black uppercase tracking-widest outline-none focus:bg-white focus:border-brand-500 focus:ring-4 focus:ring-brand-50 transition-all placeholder:text-slate-300"
                />
              </div>
              <button 
                onClick={() => addSkill(inputValue)}
                className="bg-slate-900 text-white px-8 py-4 rounded-2xl text-[11px] font-black uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/10"
              >
                Incorporate <Plus size={16} />
              </button>
           </div>

           <div className="space-y-4">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                 <Database size={12} /> Sugggested Vectors
              </p>
              <div className="flex flex-wrap gap-2">
                 {COMMON_SKILLS.filter(s => !userSkills.includes(s)).map(skill => (
                   <button
                     key={skill}
                     onClick={() => addSkill(skill)}
                     className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-[10px] font-black text-slate-500 uppercase tracking-widest hover:border-brand-300 hover:text-brand-600 hover:bg-brand-50 transition-all"
                   >
                     {skill}
                   </button>
                 ))}
              </div>
           </div>
        </div>

        {userSkills.length > 0 && (
          <div className="pt-8 border-t border-slate-100 relative z-10">
             <div className="flex items-center justify-between mb-4">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                   <Target size={12} /> Active Repertoire
                </p>
                <button onClick={() => setUserSkills([])} className="text-[9px] font-black text-slate-300 uppercase hover:text-red-500 transition-colors">Clear All</button>
             </div>
             <div className="flex flex-wrap gap-2">
                <AnimatePresence>
                  {userSkills.map(skill => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="px-4 py-2 bg-brand-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 shadow-lg shadow-brand-500/20"
                    >
                      {skill}
                      <button onClick={() => removeSkill(skill)} className="hover:text-brand-200"><X size={14} /></button>
                    </motion.span>
                  ))}
                </AnimatePresence>
             </div>
          </div>
        )}
      </div>

      {/* Projection Matrix */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
           <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight flex items-center gap-2">
              <Layers className="text-brand-600" /> Projection Results
           </h2>
           <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{matches.length} Affinities Identified</span>
        </div>

        {matches.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             {matches.map(({ company, intersection, score, fit }) => (
               <motion.div 
                 key={company.id}
                 layout
                 className="intelligence-card bg-white p-6 flex flex-col group relative overflow-hidden"
               >
                  <div className="flex items-start justify-between mb-6">
                     <div className="flex items-center gap-4">
                        <img src={company.logo_url} className="w-12 h-12 rounded-xl object-cover ring-1 ring-slate-100" referrerPolicy="no-referrer" />
                        <div>
                           <h3 className="text-sm font-black text-slate-900 uppercase tracking-tight group-hover:text-brand-600 transition-colors truncate w-32">{company.name}</h3>
                           <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">{company.category}</p>
                        </div>
                     </div>
                     <div className={cn(
                       "px-2.5 py-1 rounded text-[9px] font-black uppercase tracking-widest italic",
                       fit === 'High' ? "bg-emerald-50 text-emerald-600" : fit === 'Medium' ? "bg-brand-50 text-brand-600" : "bg-slate-50 text-slate-400"
                     )}>
                       {fit} Affinity
                     </div>
                  </div>

                  <div className="space-y-4 flex-1">
                     <div>
                        <div className="flex items-center justify-between mb-1.5">
                           <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Spectral Fit</p>
                           <p className="text-[10px] font-black text-slate-900 uppercase italic">{Math.round(score)}%</p>
                        </div>
                        <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                           <motion.div 
                             initial={{ width: 0 }}
                             animate={{ width: `${score}%` }}
                             className={cn("h-full transition-all duration-1000", fit === 'High' ? "bg-emerald-500" : fit === 'Medium' ? "bg-brand-500" : "bg-slate-300")}
                           />
                        </div>
                     </div>

                     <div>
                        <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2">Matched Vectors</p>
                        <div className="flex flex-wrap gap-1.5">
                           {intersection.map(s => (
                             <span key={s} className="px-2 py-0.5 bg-slate-50 text-slate-700 rounded text-[9px] font-black uppercase tracking-tight border border-slate-100">
                                {s}
                             </span>
                           ))}
                        </div>
                     </div>
                  </div>

                  <div className="mt-6 pt-6 border-t border-slate-50 flex items-center justify-between">
                     <span className="text-[10px] font-black text-emerald-600 flex items-center gap-1 uppercase italic tracking-tighter">
                        <CheckCircle2 size={12} /> Precision Match
                     </span>
                     <Link to={`/company/${company.id}`} className="text-[10px] font-black text-slate-400 hover:text-brand-600 uppercase tracking-widest flex items-center gap-1 transition-all group/btn">
                        Intel Profile <ChevronRight size={14} className="group-hover/btn:translate-x-0.5 transition-transform" />
                     </Link>
                  </div>
               </motion.div>
             ))}
          </div>
        ) : (
          <div className="bg-slate-50/50 border border-slate-200 border-dashed rounded-[2rem] py-20 text-center space-y-4">
             <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto text-slate-200 shadow-sm border border-slate-100">
                <Target size={32} />
             </div>
             <div>
                <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight">Zero Alignment</h3>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Inject vectors to start affinity mapping</p>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};
