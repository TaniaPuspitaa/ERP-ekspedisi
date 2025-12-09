import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { TripsView } from './components/TripsView';
import { UserRole } from './types';
import { CURRENT_USER } from './services/mockData';
import { Icons } from './components/Icons';

export default function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [role, setRole] = useState<UserRole>(CURRENT_USER.role);
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  // Simple Router Switch
  const renderView = () => {
    switch(currentView) {
      case 'dashboard': return <Dashboard />;
      case 'trips': return <TripsView />;
      case 'fleet': return <div className="p-10 text-center text-slate-500">Asset & Fleet Management Module (Phase 1 Complete)</div>;
      case 'inventory': return <div className="p-10 text-center text-slate-500">Inventory & Fuel Module (Pilot Testing)</div>;
      case 'finance': return <div className="p-10 text-center text-slate-500">Accounting Module (Development)</div>;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-cryo-dark text-slate-200 font-sans selection:bg-cryo-highlight selection:text-slate-900">
      <Sidebar 
        currentView={currentView} 
        onChangeView={setCurrentView} 
        currentUserRole={role}
      />
      
      <main className={`transition-all duration-300 ${isSidebarOpen ? 'ml-64' : 'ml-0'} min-h-screen flex flex-col`}>
        {/* Top Navbar */}
        <header className="h-20 border-b border-slate-800 bg-cryo-dark/90 backdrop-blur-md sticky top-0 z-10 px-8 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-white capitalize">{currentView.replace('-', ' ')}</h2>
            <p className="text-xs text-slate-500">
              {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>

          <div className="flex items-center space-x-6">
            {/* Role Switcher for Demo */}
            <div className="hidden md:flex items-center space-x-2 bg-slate-900 p-1 rounded-lg border border-slate-800">
              <span className="text-[10px] text-slate-500 uppercase font-bold px-2">RBAC Mode:</span>
              <select 
                value={role} 
                onChange={(e) => setRole(e.target.value as UserRole)}
                className="bg-transparent text-xs text-white outline-none font-mono cursor-pointer"
              >
                {Object.values(UserRole).map(r => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </div>

            <div className="relative">
               <button className="text-slate-400 hover:text-white transition-colors">
                 <Icons.Alert className="w-5 h-5" />
                 <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
               </button>
            </div>

            <div className="flex items-center pl-6 border-l border-slate-800">
              <div className="text-right mr-3 hidden sm:block">
                <p className="text-sm font-medium text-white">{CURRENT_USER.name}</p>
                <p className="text-xs text-cryo-accent">{role}</p>
              </div>
              <img 
                src={CURRENT_USER.avatarUrl} 
                alt="Profile" 
                className="w-10 h-10 rounded-full border-2 border-slate-700 p-0.5"
              />
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 p-8 bg-gradient-to-br from-cryo-dark to-slate-900">
          {renderView()}
        </div>
      </main>
    </div>
  );
}