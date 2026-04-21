import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  Home, 
  Search, 
  LayoutGrid, 
  ArrowLeftRight, 
  Target, 
  BarChart3, 
  Menu, 
  X,
  GraduationCap,
  Bell,
  Command,
  ChevronRight
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

interface NavItemProps {
  to: string;
  icon: React.ElementType;
  label: string;
  onClick?: () => void;
}

const NavItem = ({ to, icon: Icon, label, onClick }: NavItemProps) => (
  <NavLink
    to={to}
    onClick={onClick}
    className={({ isActive }) => cn(
      "flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl transition-all duration-200 group relative",
      isActive 
        ? "bg-brand-50 text-brand-700 font-semibold" 
        : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
    )}
  >
    {({ isActive }) => (
      <>
        <Icon className={cn("w-[20px] h-[20px]", "transition-colors")} strokeWidth={isActive ? 2.5 : 2} />
        <span className="text-sm tracking-tight">{label}</span>
        {isActive && (
          <motion.div 
            layoutId="active-nav"
            className="absolute left-[-16px] w-1.5 h-6 bg-brand-600 rounded-r-full"
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          />
        )}
      </>
    )}
  </NavLink>
);

export const Shell = ({ children }: { children: React.ReactNode }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsSidebarOpen(false);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-[#fcfdfe] font-sans text-slate-900 flex">
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex w-72 flex-col fixed inset-y-0 border-r border-slate-200/60 bg-white">
        <div className="p-7 flex items-center gap-3 border-b border-slate-100/50">
          <div className="bg-brand-600 w-10 h-10 rounded-[12px] flex items-center justify-center shadow-lg shadow-brand-500/20 ring-4 ring-brand-50">
            <GraduationCap className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-extrabold text-[15px] leading-tight tracking-tight text-slate-900">
              PES PLACEMENT
              <span className="block text-[9px] font-black text-brand-600 tracking-widest uppercase mt-0.5">
                INTEL PLATFORM
              </span>
            </h1>
          </div>
        </div>

        <div className="flex-1 px-4 py-8 overflow-y-auto custom-scrollbar">
          <div className="space-y-1">
            <div className="px-4 mb-4">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Main Hub</span>
            </div>
            <NavItem to="/" icon={Home} label="Dashboard" />
            <NavItem to="/explore" icon={Search} label="Explorer" />
            <NavItem to="/analytics" icon={BarChart3} label="Global Market" />
          </div>

          <div className="mt-10 space-y-1">
            <div className="px-4 mb-4">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Decision Tools</span>
            </div>
            <NavItem to="/compare" icon={ArrowLeftRight} label="Benchmarking" />
            <NavItem to="/skill-mapping" icon={Target} label="Skill Relevance" />
          </div>
        </div>

        <div className="p-4 border-t border-slate-100/50">
          <div className="bg-slate-50/80 rounded-2xl p-4 border border-slate-100/50">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-brand-100 border border-brand-200 flex items-center justify-center text-brand-700 font-bold text-xs">
                PES
              </div>
              <div>
                <p className="text-xs font-bold text-slate-800">Intelligence Node</p>
                <p className="text-[10px] text-slate-500 font-medium">Placement Cycle 2026</p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content View */}
      <div className="flex-1 lg:ml-72 flex flex-col min-h-screen">
        {/* Top Header */}
        <header className="h-16 border-b border-slate-200/60 bg-white/80 backdrop-blur-md sticky top-0 z-40 px-4 md:px-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 text-slate-500 hover:bg-slate-50 rounded-xl"
            >
              <Menu size={20} />
            </button>
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-lg group cursor-pointer hover:bg-slate-200 transition-colors">
              <Command size={14} className="text-slate-400" />
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Quick Search</span>
              <div className="flex items-center gap-1 ml-4">
                <span className="px-1.5 py-0.5 rounded border border-slate-200 bg-white text-[9px] font-bold text-slate-400">⌘</span>
                <span className="px-1.5 py-0.5 rounded border border-slate-200 bg-white text-[9px] font-bold text-slate-400">K</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-xl relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-brand-600 rounded-full border-2 border-white" />
            </button>
            <div className="h-8 w-px bg-slate-200" />
            <div className="flex items-center gap-2">
              <div className="text-right hidden sm:block">
                <p className="text-[11px] font-bold text-slate-900 leading-none">Intelligence.node_01</p>
                <p className="text-[9px] text-emerald-600 font-black uppercase tracking-widest mt-1">Status: Active</p>
              </div>
              <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center text-white font-black text-[10px]">
                SRM
              </div>
            </div>
          </div>
        </header>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isSidebarOpen && (
            <>
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsSidebarOpen(false)}
                className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[60] lg:hidden"
              />
              <motion.aside 
                initial={{ x: -280 }}
                animate={{ x: 0 }}
                exit={{ x: -280 }}
                className="fixed inset-y-0 left-0 w-72 bg-white z-[70] lg:hidden p-6 flex flex-col"
              >
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <GraduationCap className="w-6 h-6 text-brand-600" />
                    <span className="font-extrabold text-sm tracking-tight">PES INTEL</span>
                  </div>
                  <button onClick={() => setIsSidebarOpen(false)} className="p-2 text-slate-400 hover:bg-slate-50 rounded-xl">
                    <X size={20} />
                  </button>
                </div>
                <nav className="space-y-1">
                  <NavItem to="/" icon={Home} label="Dashboard" />
                  <NavItem to="/explore" icon={Search} label="Explorer" />
                  <NavItem to="/analytics" icon={BarChart3} label="Global Market" />
                  <div className="pt-6 pb-2 px-4 uppercase text-[9px] font-black text-slate-400 tracking-widest">Tools</div>
                  <NavItem to="/compare" icon={ArrowLeftRight} label="Benchmarking" />
                  <NavItem to="/skill-mapping" icon={Target} label="Skill Relevance" />
                </nav>
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        <main className="flex-1 p-4 md:p-8 lg:p-10 w-full overflow-x-hidden">
          {children}
        </main>
      </div>
    </div>
  );
};
