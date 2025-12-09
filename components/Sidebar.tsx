import React from 'react';
import { Icons } from './Icons';
import { UserRole } from '../types';

interface SidebarProps {
  currentView: string;
  onChangeView: (view: string) => void;
  currentUserRole: UserRole;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onChangeView, currentUserRole }) => {
  
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Icons.Dashboard, roles: [UserRole.ADMIN, UserRole.FLEET_MANAGER, UserRole.FINANCE] },
    { id: 'trips', label: 'Load & Trip Mgmt', icon: Icons.Map, roles: [UserRole.ADMIN, UserRole.FLEET_MANAGER, UserRole.DRIVER] },
    { id: 'fleet', label: 'Asset & Fleet', icon: Icons.Fleet, roles: [UserRole.ADMIN, UserRole.FLEET_MANAGER] },
    { id: 'inventory', label: 'Inventory & Fuel', icon: Icons.Inventory, roles: [UserRole.ADMIN, UserRole.FINANCE] },
    { id: 'finance', label: 'Accounting', icon: Icons.Report, roles: [UserRole.ADMIN, UserRole.FINANCE] },
  ];

  const filteredItems = menuItems.filter(item => item.roles.includes(currentUserRole));

  return (
    <aside className="w-64 h-screen bg-cryo-dark border-r border-slate-800 flex flex-col fixed left-0 top-0 z-20">
      <div className="h-20 flex items-center px-6 border-b border-slate-800">
        <div className="bg-cryo-accent/20 p-2 rounded-lg mr-3">
          <Icons.Cooling className="text-cryo-highlight w-6 h-6" />
        </div>
        <div>
          <h1 className="text-white font-bold tracking-wider text-lg">CRYO-LOGIS</h1>
          <p className="text-slate-500 text-xs font-mono">ERP SYSTEM v2.1</p>
        </div>
      </div>

      <nav className="flex-1 py-6 px-3 space-y-1">
        {filteredItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onChangeView(item.id)}
              className={`w-full flex items-center px-3 py-3 rounded-lg transition-all duration-200 group
                ${isActive 
                  ? 'bg-gradient-to-r from-cryo-accent/20 to-transparent text-cryo-highlight border-l-2 border-cryo-highlight' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
            >
              <Icon className={`w-5 h-5 mr-3 ${isActive ? 'text-cryo-highlight' : 'text-slate-500 group-hover:text-white'}`} />
              <span className="font-medium text-sm">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-800">
          <div className="flex items-center mb-3">
            <div className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse"></div>
            <span className="text-xs text-slate-400 font-mono">SYSTEM ONLINE</span>
          </div>
          <p className="text-[10px] text-slate-600">
            Latency: 24ms<br/>
            AI Services: Connected
          </p>
        </div>
      </div>
    </aside>
  );
};