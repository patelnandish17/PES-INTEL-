import React, { useState, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Globe, 
  Linkedin, 
  Twitter, 
  Facebook, 
  Instagram, 
  MapPin, 
  Users, 
  TrendingUp, 
  DollarSign, 
  ShieldCheck, 
  Zap, 
  Target, 
  Activity, 
  ChevronRight,
  ExternalLink,
  Building2,
  Mail,
  Phone,
  BarChart4,
  Heart
} from 'lucide-react';
import { useCompanyData } from '../hooks/useCompanyData';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

// Definitions moved up to avoid hoisting issues
const Rocket = ({ size, className }: { size: number, className?: string }) => <TrendingUp size={size} className={className} />;
const User = ({ size, className }: { size: number, className?: string }) => <Users size={size} className={className} />;
const ArrowLeftRight = ({ size, className }: { size: number, className?: string }) => <Activity size={size} className={className} />;

export const CompanyDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { companies, loading } = useCompanyData();
  const [activeTab, setActiveTab] = useState('Overview');

  const company = useMemo(() => companies.find(c => c.id === id), [companies, id]);

  if (loading) {
    return (
      <div className="space-y-10 animate-pulse">
        <div className="h-48 bg-slate-100 rounded-[2rem]" />
        <div className="grid grid-cols-4 gap-8">
           <div className="h-96 bg-slate-50 rounded-[2.5rem]" />
           <div className="col-span-3 h-96 bg-slate-50 rounded-[2.5rem]" />
        </div>
      </div>
    );
  }

  if (!company) {
    return (
      <div className="py-24 text-center">
        <h2 className="text-2xl font-black text-slate-900 uppercase">Access Denied</h2>
        <p className="text-slate-500 mt-2">Intelligence node not found in current matrix.</p>
        <button onClick={() => navigate('/explore')} className="mt-8 px-6 py-3 bg-slate-900 text-white rounded-xl font-bold uppercase text-[10px] tracking-widest">
           Return to Hub
        </button>
      </div>
    );
  }

  const sections = [
    { id: 'Overview', label: 'Overview', icon: Building2 },
    { id: 'Business', label: 'Strategy', icon: Target },
    { id: 'Culture', label: 'Workforce', icon: Heart },
    { id: 'Tech', label: 'Tech Stack', icon: Zap },
    { id: 'Financials', label: 'Financials', icon: ShieldCheck },
    { id: 'Leadership', label: 'Leadership', icon: Users },
  ];

  return (
    <div className="space-y-10 max-w-[1400px] mx-auto pb-24">
      <nav className="flex items-center justify-between">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-brand-600 transition-colors group"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Matrix
        </button>
        <div className="flex items-center gap-4">
           <span className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em italic]">Dossier.Status // Verified</span>
           <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
        </div>
      </nav>

      <header className="intelligence-card bg-slate-900 text-white p-8 md:p-12 relative overflow-hidden group">
         <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-brand-600/20 to-transparent pointer-events-none" />
         <div className="relative z-10 flex flex-col md:flex-row gap-10 items-center md:items-start text-center md:text-left">
            <div className="relative">
               <img 
                 src={company.logo_url} 
                 alt={company.name} 
                 className="w-32 h-32 rounded-[2rem] object-cover bg-white p-2 shadow-2xl ring-4 ring-white/10"
                 referrerPolicy="no-referrer"
               />
               <motion.div 
                 animate={{ scale: [1, 1.1, 1] }}
                 transition={{ repeat: Infinity, duration: 2 }}
                 className="absolute -bottom-2 -right-2 bg-emerald-500 text-white p-2 rounded-xl shadow-lg ring-4 ring-slate-900"
               >
                 <ShieldCheck size={20} />
               </motion.div>
            </div>
            
            <div className="flex-1 space-y-4">
               <div>
                  <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mb-2">
                     <span className="px-3 py-1 bg-brand-500/20 text-brand-400 rounded-full text-[10px] font-black uppercase tracking-widest border border-brand-500/30">
                        {company.category}
                     </span>
                     <span className="px-3 py-1 bg-white/10 text-slate-300 rounded-full text-[10px] font-black uppercase tracking-widest border border-white/10">
                        EST. {company.incorporation_year}
                     </span>
                  </div>
                  <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase leading-none italic">
                     {company.name}
                  </h1>
               </div>
               
               <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-4">
                  <div>
                     <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">HQ Location</p>
                     <p className="text-sm font-bold truncate flex items-center gap-1.5">
                        <MapPin size={14} className="text-brand-500" /> {company.headquarters_address.split(',')[0]}
                     </p>
                  </div>
                  <div>
                     <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Velo Rating</p>
                     <p className="text-sm font-bold flex items-center gap-1.5">
                        <Activity size={14} className="text-brand-500" /> {company.hiring_velocity} Velo
                     </p>
                  </div>
                  <div>
                     <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">GD Sentiment</p>
                     <p className="text-sm font-bold flex items-center gap-1.5 text-emerald-400">
                        {company.glassdoor_rating} <Target size={14} />
                     </p>
                  </div>
                  <div>
                     <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Market State</p>
                     <p className="text-sm font-bold flex items-center gap-1.5 text-indigo-400">
                       <Zap size={14} /> {company.profitability_status}
                     </p>
                  </div>
               </div>
            </div>

            <div className="flex flex-col gap-3">
               <a 
                 href={company.website_url} 
                 target="_blank" 
                 rel="noreferrer" 
                 className="bg-white text-slate-900 px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-brand-50 transition-colors shadow-lg shadow-white/5"
               >
                 Core Web <ExternalLink size={14} />
               </a>
               <div className="flex gap-2">
                  <a href={company.linkedin_url} className="p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-colors border border-white/5"><Linkedin size={18} /></a>
                  <a href={company.twitter_handle} className="p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-colors border border-white/5"><Twitter size={18} /></a>
               </div>
            </div>
         </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
         <aside className="lg:sticky lg:top-32 space-y-4">
            <div className="intelligence-card bg-white p-4">
               <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-4 py-2 border-b border-slate-50 mb-2 italic">Dossier Map</p>
               <nav className="space-y-1">
                  {sections.map(s => (
                    <button
                      key={s.id}
                      onClick={() => setActiveTab(s.id)}
                      className={cn(
                        "w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 group text-left",
                        activeTab === s.id ? "bg-slate-900 text-white shadow-xl shadow-slate-900/10 scale-[1.02]" : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <s.icon size={18} strokeWidth={activeTab === s.id ? 2.5 : 2} />
                        <span className="text-[11px] font-black uppercase tracking-widest">{s.label}</span>
                      </div>
                      <ChevronRight size={14} className={cn("transition-transform", activeTab === s.id ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0 group-hover:opacity-50")} />
                    </button>
                  ))}
               </nav>
            </div>

            <Link to="/compare" className="intelligence-card p-6 bg-brand-600 text-white flex items-center justify-between group overflow-hidden relative">
               <div className="relative z-10">
                  <p className="text-[9px] font-black uppercase tracking-widest text-brand-200 mb-1">Benchmarking</p>
                  <p className="text-xs font-black uppercase">Run Multi-Vector Analysis</p>
               </div>
               <ArrowLeftRight size={20} />
               <Target className="absolute -right-6 -bottom-6 w-24 h-24 text-white/10 group-hover:scale-110 transition-transform" />
            </Link>
         </aside>

         <div className="lg:col-span-3 space-y-8 min-h-[600px]">
            <AnimatePresence mode="wait">
               <motion.div
                 key={activeTab}
                 initial={{ opacity: 0, x: 20 }}
                 animate={{ opacity: 1, x: 0 }}
                 exit={{ opacity: 0, x: -20 }}
                 transition={{ duration: 0.2 }}
                 className="intelligence-card bg-white p-10 md:p-12"
               >
                  {activeTab === 'Overview' && (
                    <div className="space-y-12">
                       <div className="max-w-3xl">
                          <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight mb-4 flex items-center gap-3">
                             <Building2 className="text-brand-600" /> Intelligence Summary
                          </h2>
                          <p className="text-slate-600 text-lg font-medium leading-relaxed italic">
                             "{company.overview_text}"
                          </p>
                       </div>

                       <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                          <div className="space-y-6">
                             <div className="pb-4 border-b border-slate-50">
                                <p className="data-label">Nature of Operation</p>
                                <p className="text-sm font-bold text-slate-800 mt-1">{company.nature_of_company}</p>
                             </div>
                             <div className="pb-4 border-b border-slate-50">
                                <p className="data-label">Office Topology</p>
                                <p className="text-sm font-bold text-slate-800 mt-1">{company.office_count} Active Hubs // {company.office_locations}</p>
                             </div>
                             <div className="pb-4 border-b border-slate-50">
                                <p className="data-label">Global Presence</p>
                                <p className="text-sm font-bold text-slate-800 mt-1">{company.operating_countries}</p>
                             </div>
                          </div>
                          <div className="space-y-6">
                             <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                                <p className="data-label mb-2">History & Temporal Trajectory</p>
                                <p className="text-xs font-medium text-slate-500 leading-relaxed">{company.history_timeline}</p>
                             </div>
                             <div className="p-6 bg-brand-50/50 rounded-2xl border border-brand-100/50">
                                <p className="data-label text-brand-600 mb-2">Recent News Stream</p>
                                <p className="text-xs font-bold text-brand-700 leading-relaxed italic">{company.recent_news}</p>
                             </div>
                          </div>
                       </div>
                    </div>
                  )}

                  {activeTab === 'Business' && (
                    <div className="space-y-12">
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                          <div className="space-y-8">
                             <section>
                                <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-4 italic flex items-center gap-2">
                                   <Zap size={14} className="text-brand-600" /> Value Positioning
                                </h3>
                                <div className="space-y-6">
                                   <div>
                                      <p className="data-label">Core Value Prop</p>
                                      <p className="text-sm font-bold text-slate-800 mt-1">{company.core_value_proposition}</p>
                                   </div>
                                   <div>
                                      <p className="data-label">Market Differentiators</p>
                                      <p className="text-sm font-bold text-slate-800 mt-1">{company.unique_differentiators}</p>
                                   </div>
                                </div>
                             </section>

                             <section>
                                <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-4 italic flex items-center gap-2">
                                   <Target size={14} className="text-brand-600" /> Market Capacity
                                </h3>
                                <div className="grid grid-cols-3 gap-4">
                                   <div className="bg-slate-50 p-4 rounded-xl text-center">
                                      <p className="data-label mb-1">TAM</p>
                                      <p className="text-xs font-black text-slate-900">{company.tam}</p>
                                   </div>
                                   <div className="bg-slate-50 p-4 rounded-xl text-center">
                                      <p className="data-label mb-1">SAM</p>
                                      <p className="text-xs font-black text-slate-900">{company.sam}</p>
                                   </div>
                                   <div className="bg-slate-50 p-4 rounded-xl text-center">
                                      <p className="data-label mb-1">SOM</p>
                                      <p className="text-xs font-black text-slate-900">{company.som}</p>
                                   </div>
                                </div>
                             </section>
                          </div>

                          <div className="space-y-8">
                             <div className="p-8 bg-slate-900 text-white rounded-[2rem] relative overflow-hidden">
                                <Activity className="absolute -right-8 -bottom-8 w-40 h-40 text-white/5" />
                                <div className="relative z-10">
                                   <p className="text-[10px] font-black text-brand-400 uppercase tracking-widest mb-4">Strategic Radar</p>
                                   <div className="space-y-4">
                                      <div>
                                         <p className="text-[9px] font-bold text-slate-400 uppercase">Competitive Advantages</p>
                                         <p className="text-xs font-bold text-white mt-1 leading-relaxed italic">{company.competitive_advantages}</p>
                                      </div>
                                      <div>
                                         <p className="text-[9px] font-bold text-slate-400 uppercase">Strategic Priorities</p>
                                         <p className="text-xs font-bold text-white mt-1 leading-relaxed">{company.strategic_priorities}</p>
                                      </div>
                                   </div>
                                </div>
                             </div>
                          </div>
                       </div>
                    </div>
                  )}

                  {activeTab === 'Culture' && (
                    <div className="space-y-12">
                       <div className="flex flex-col md:flex-row gap-12">
                          <div className="flex-1 space-y-10">
                             <section>
                                <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-6">Workplace DNA</h3>
                                <p className="text-lg font-medium text-slate-600 leading-relaxed italic border-l-4 border-brand-600 pl-6 mb-8">
                                   {company.work_culture_summary}
                                </p>
                                <div className="grid grid-cols-2 gap-6">
                                   <div className="p-5 bg-slate-50 rounded-2xl">
                                      <p className="data-label mb-2">Psychological Safety</p>
                                      <p className="text-xs font-bold text-slate-700">{company.psychological_safety}</p>
                                   </div>
                                   <div className="p-5 bg-slate-50 rounded-2xl">
                                      <p className="data-label mb-2">Diversity Index</p>
                                      <p className="text-xl font-black text-brand-600">{company.diversity_inclusion_score}/100</p>
                                   </div>
                                </div>
                             </section>

                             <section className="bg-slate-50/50 p-8 rounded-[2rem] border border-slate-100">
                                <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Welfare & Logistics</h3>
                                <div className="grid grid-cols-2 gap-y-6 gap-x-8">
                                   <div>
                                      <p className="data-label">Remote Protocol</p>
                                      <p className="text-xs font-bold text-slate-800 mt-1">{company.remote_policy_details}</p>
                                   </div>
                                   <div>
                                      <p className="data-label">Typical Bandwidth</p>
                                      <p className="text-xs font-bold text-slate-800 mt-1">{company.typical_hours} // {company.weekend_work}</p>
                                   </div>
                                   <div>
                                      <p className="data-label">Healthcare Stack</p>
                                      <p className="text-xs font-bold text-slate-800 mt-1">{company.family_health_insurance}</p>
                                   </div>
                                   <div>
                                      <p className="data-label">Lifestyle Benefits</p>
                                      <p className="text-xs font-bold text-slate-800 mt-1 truncate">{company.lifestyle_benefits}</p>
                                   </div>
                                </div>
                             </section>
                          </div>
                          
                          <div className="w-full md:w-80 space-y-6">
                             <div className="p-6 bg-slate-900 text-white rounded-[2rem]">
                                <p className="text-[9px] font-black text-brand-500 uppercase tracking-widest mb-4">Retention Dynamics</p>
                                <div className="space-y-6">
                                   <div>
                                      <p className="text-[9px] font-bold text-slate-500 uppercase">Avg. Tenure</p>
                                      <p className="text-2xl font-black">{company.avg_retention_tenure}</p>
                                   </div>
                                   <div>
                                      <p className="text-[9px] font-bold text-slate-500 uppercase">Burnout Risk</p>
                                      <p className={cn(
                                        "text-xs font-bold uppercase tracking-widest px-2 py-0.5 rounded inline-block",
                                        company.burnout_risk === 'Low' ? "bg-emerald-500/10 text-emerald-400" : "bg-orange-500/10 text-orange-400"
                                      )}>{company.burnout_risk}</p>
                                   </div>
                                </div>
                             </div>
                          </div>
                       </div>
                    </div>
                  )}

                  {activeTab === 'Tech' && (
                    <div className="space-y-12">
                       <section>
                          <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-8 flex items-center gap-3">
                             <Zap className="text-brand-600" /> Core Technology Stack
                          </h3>
                          <div className="flex flex-wrap gap-3">
                             {company.tech_stack.split(',').map((tech: string, i: number) => (
                               <div key={i} className="flex items-center gap-2 px-5 py-3 bg-slate-900 text-white rounded-2xl text-xs font-black uppercase tracking-widest transition-all hover:scale-105 hover:shadow-xl hover:shadow-brand-500/20">
                                  <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 4, ease: "linear" }} className="w-1.5 h-1.5 rounded-full bg-brand-500" />
                                  {tech.trim()}
                               </div>
                             ))}
                          </div>
                       </section>

                       <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                          <div className="p-8 bg-slate-50 rounded-[2rem] border border-slate-100">
                             <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6 italic">Innovation Vectors</h4>
                             <div className="space-y-6">
                                <div>
                                   <p className="data-label">R&D Commitment</p>
                                   <p className="text-sm font-bold text-slate-800 mt-1">{company.r_and_d_investment}</p>
                                </div>
                                <div>
                                   <p className="data-label">AI/ML Sophistication</p>
                                   <p className="text-sm font-bold text-brand-600 mt-1 italic">{company.ai_ml_adoption_level}/10 Adoption</p>
                                </div>
                                <div>
                                   <p className="data-label">Cybersec Posture</p>
                                   <p className="text-sm font-bold text-slate-800 mt-1">{company.cybersecurity_posture}</p>
                                </div>
                             </div>
                          </div>
                          
                          <div className="p-8 bg-brand-600 text-white rounded-[2rem] relative overflow-hidden group">
                             <Rocket size={180} className="absolute -right-8 -bottom-8 w-48 h-48 text-white/10 group-hover:scale-110 transition-transform" />
                             <div className="relative z-10">
                                <p className="text-[9px] font-black text-brand-200 uppercase tracking-widest mb-4">Innovation Roadmap</p>
                                <p className="text-base font-bold leading-relaxed">{company.innovation_roadmap}</p>
                                <div className="mt-8 pt-6 border-t border-white/10">
                                   <p className="text-[9px] font-black text-brand-200 uppercase tracking-widest mb-2">Product Pipeline</p>
                                   <p className="text-xs font-medium leading-relaxed italic">{company.product_pipeline}</p>
                                </div>
                             </div>
                          </div>
                       </div>
                    </div>
                  )}

                  {activeTab === 'Leadership' && (
                    <div className="space-y-12">
                       <section className="flex flex-col md:flex-row gap-12 items-center md:items-start">
                          <div className="w-48 h-48 rounded-full bg-slate-100 flex items-center justify-center border-8 border-white shadow-2xl relative">
                             <User size={80} className="text-slate-300" />
                             <div className="absolute -bottom-2 right-4 bg-brand-600 text-white p-2 rounded-xl">
                                <Linkedin size={20} />
                             </div>
                          </div>
                          <div className="flex-1 space-y-4">
                             <div>
                                <p className="data-label text-brand-600">Executive Leadership</p>
                                <h3 className="text-4xl font-black text-slate-900 uppercase tracking-tighter italic">{company.ceo_name}</h3>
                                <p className="text-lg font-bold text-slate-400 mt-1">Chief Executive Officer</p>
                             </div>
                             <div className="flex flex-wrap gap-2 pt-4">
                                <a href={company.ceo_linkedin_url} className="px-6 py-2 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                                   Connect via ID <ExternalLink size={12} />
                                </a>
                                <button className="px-6 py-2 border border-slate-200 rounded-xl text-[10px] font-black text-slate-600 uppercase tracking-widest hover:bg-slate-50">
                                   View Board Matrix
                                </button>
                             </div>
                          </div>
                       </section>

                       <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                          <div className="p-8 bg-slate-50 rounded-[2rem] border border-slate-100">
                             <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6 italic">Support Grid</h4>
                             <div className="space-y-6">
                                <div className="flex items-center gap-4">
                                   <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center shadow-sm text-slate-400"><Mail size={18} /></div>
                                   <div>
                                      <p className="data-label">Node Email</p>
                                      <p className="text-xs font-bold text-slate-800">{company.primary_contact_email}</p>
                                   </div>
                                </div>
                                <div className="flex items-center gap-4">
                                   <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center shadow-sm text-slate-400"><Phone size={18} /></div>
                                   <div>
                                      <p className="data-label">Secure Line</p>
                                      <p className="text-xs font-bold text-slate-800">{company.primary_phone_number}</p>
                                   </div>
                                </div>
                             </div>
                          </div>
                          
                          <div className="p-8 bg-slate-100/50 rounded-[2rem] border border-slate-200 border-dashed">
                             <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Intelligence Pathways</h4>
                             <p className="text-xs font-medium text-slate-600 leading-relaxed italic">{company.warm_intro_pathways}</p>
                          </div>
                       </div>
                    </div>
                  )}

                  {activeTab === 'Financials' && (
                    <div className="space-y-12">
                       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          <div className="p-8 bg-white border border-slate-100 rounded-2xl shadow-sm text-center">
                             <p className="data-label mb-2">Annual Revenue</p>
                             <p className="text-2xl font-black text-slate-900 tracking-tighter uppercase italic">{company.annual_revenue}</p>
                          </div>
                          <div className="p-8 bg-emerald-50 rounded-2xl border border-emerald-100 text-center">
                             <p className="data-label text-emerald-600 mb-2">EBITDA Status</p>
                             <p className="text-2xl font-black text-emerald-700 tracking-tighter uppercase italic">{company.profitability_status}</p>
                          </div>
                          <div className="p-8 bg-white border border-slate-100 rounded-2xl shadow-sm text-center">
                             <p className="data-label mb-2">Market Valuation</p>
                             <p className="text-2xl font-black text-slate-900 tracking-tighter uppercase italic">{company.valuation}</p>
                          </div>
                       </div>

                       <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                          <div className="space-y-8">
                             <section>
                                <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-6">Risk Index</h3>
                                <div className="space-y-6">
                                   <div className="p-6 bg-slate-50 rounded-2xl">
                                      <p className="data-label mb-2">Structural Macro Risks</p>
                                      <p className="text-xs font-medium text-slate-600 leading-relaxed italic text-center mx-auto">{company.macro_risks}</p>
                                   </div>
                                   <div className="flex gap-4">
                                      <div className="flex-1 p-5 bg-orange-50 rounded-2xl">
                                         <p className="data-label text-orange-600 mb-1">Burn Multiplier</p>
                                         <p className="text-sm font-black text-orange-700">{company.burn_multiplier}</p>
                                      </div>
                                      <div className="flex-1 p-5 bg-brand-50 rounded-2xl">
                                         <p className="data-label text-brand-600 mb-1">ESG Rating</p>
                                         <p className="text-sm font-black text-brand-700 uppercase tracking-tighter">{company.esg_ratings}</p>
                                      </div>
                                   </div>
                                </div>
                             </section>
                          </div>

                          <div className="space-y-6">
                             <div className="p-8 bg-slate-900 text-white rounded-[2rem] relative overflow-hidden">
                                <div className="relative z-10">
                                   <p className="text-[10px] font-black text-brand-500 uppercase tracking-widest mb-6">Capital Vector</p>
                                   <div className="space-y-6">
                                      <div>
                                         <p className="text-[9px] font-bold text-slate-500 uppercase">Key Deployment Nodes</p>
                                         <p className="text-xs font-bold mt-1 text-white leading-relaxed">{company.key_investors}</p>
                                      </div>
                                      <div>
                                         <p className="text-[9px] font-bold text-slate-500 uppercase">Funding Sequence</p>
                                         <p className="text-xs font-bold mt-1 text-white leading-relaxed truncate">{company.recent_funding_rounds}</p>
                                      </div>
                                   </div>
                                </div>
                             </div>
                          </div>
                       </div>
                    </div>
                  )}
               </motion.div>
            </AnimatePresence>
         </div>
      </div>
    </div>
  );
};
