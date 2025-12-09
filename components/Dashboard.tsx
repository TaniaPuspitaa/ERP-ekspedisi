import React from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar, Legend } from 'recharts';
import { Icons } from './Icons';
import { MOCK_TRUCKS } from '../services/mockData';

const data = [
  { name: '08:00', temp: -18.2, compliance: -18 },
  { name: '10:00', temp: -18.0, compliance: -18 },
  { name: '12:00', temp: -17.8, compliance: -18 },
  { name: '14:00', temp: -17.5, compliance: -18 },
  { name: '16:00', temp: -15.0, compliance: -18 }, // Anomaly
  { name: '18:00', temp: -16.5, compliance: -18 },
  { name: '20:00', temp: -17.9, compliance: -18 },
];

const fuelData = [
  { name: 'Mon', consumption: 400, distance: 1200 },
  { name: 'Tue', consumption: 300, distance: 950 },
  { name: 'Wed', consumption: 550, distance: 1600 },
  { name: 'Thu', consumption: 420, distance: 1250 },
  { name: 'Fri', consumption: 480, distance: 1400 },
];

export const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Active Fleet', value: `${MOCK_TRUCKS.filter(t => t.status === 'Active').length}/${MOCK_TRUCKS.length}`, sub: 'Vehicles on road', icon: Icons.Fleet, color: 'text-blue-400' },
          { label: 'Avg. Temp Deviation', value: '0.4°C', sub: 'Last 24 hours', icon: Icons.Temperature, color: 'text-green-400' },
          { label: 'Fuel Efficiency', value: '3.2 km/L', sub: '-2% vs last week', icon: Icons.Fuel, color: 'text-yellow-400' },
          { label: 'Alerts', value: '3', sub: 'Requires attention', icon: Icons.Alert, color: 'text-red-400' },
        ].map((stat, i) => (
          <div key={i} className="bg-cryo-card border border-slate-700/50 p-6 rounded-2xl shadow-xl hover:border-cryo-accent/50 transition-colors">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-slate-400 text-sm font-medium mb-1">{stat.label}</p>
                <h3 className="text-2xl font-bold text-white">{stat.value}</h3>
                <p className="text-xs text-slate-500 mt-2">{stat.sub}</p>
              </div>
              <div className={`p-3 rounded-xl bg-slate-900 ${stat.color}`}>
                <stat.icon size={20} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Main Visuals Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Real-time Map Simulation */}
        <div className="lg:col-span-2 bg-cryo-card border border-slate-700/50 rounded-2xl p-6 shadow-xl relative overflow-hidden group">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-white flex items-center">
              <Icons.Map className="w-5 h-5 mr-2 text-cryo-highlight" />
              Live Fleet Tracking
            </h3>
            <span className="px-2 py-1 bg-green-500/10 text-green-400 text-xs rounded border border-green-500/20 animate-pulse">
              LIVE UPDATES
            </span>
          </div>
          
          <div className="h-[350px] bg-slate-900 rounded-xl relative border border-slate-800 overflow-hidden">
             {/* Abstract Map Background */}
             <div className="absolute inset-0 opacity-20" style={{
                backgroundImage: 'radial-gradient(#334155 1px, transparent 1px)',
                backgroundSize: '20px 20px'
             }}></div>
             
             {/* Simulated Route Line */}
             <svg className="absolute inset-0 w-full h-full pointer-events-none">
               <path d="M 100 250 Q 250 100 450 150 T 700 200" fill="none" stroke="#0f766e" strokeWidth="2" strokeDasharray="5,5" />
             </svg>

             {/* Moving Truck Markers */}
             <div className="absolute top-[30%] left-[20%] group/marker cursor-pointer">
                <div className="w-4 h-4 bg-cryo-highlight rounded-full shadow-[0_0_15px_rgba(45,212,191,0.6)] animate-pulse"></div>
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-800 text-xs py-1 px-2 rounded border border-slate-700 whitespace-nowrap opacity-0 group-hover/marker:opacity-100 transition-opacity z-10">
                  TRK-001 (-18°C)
                </div>
             </div>
             
             <div className="absolute top-[45%] left-[60%] group/marker cursor-pointer">
                <div className="w-4 h-4 bg-red-500 rounded-full shadow-[0_0_15px_rgba(239,68,68,0.6)] animate-pulse"></div>
                 <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-800 text-xs py-1 px-2 rounded border border-red-900 text-red-200 whitespace-nowrap opacity-0 group-hover/marker:opacity-100 transition-opacity z-10">
                  TRK-003 (Compliance Warning)
                </div>
             </div>
          </div>
        </div>

        {/* Temperature Compliance Chart */}
        <div className="bg-cryo-card border border-slate-700/50 rounded-2xl p-6 shadow-xl">
           <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-white flex items-center">
              <Icons.Activity className="w-5 h-5 mr-2 text-cryo-highlight" />
              Temp. Stability
            </h3>
          </div>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2dd4bf" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#2dd4bf" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} domain={[-20, -10]} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#fff' }}
                  itemStyle={{ color: '#2dd4bf' }}
                />
                <Area type="monotone" dataKey="temp" stroke="#2dd4bf" strokeWidth={3} fillOpacity={1} fill="url(#colorTemp)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

       {/* Cost/Efficiency Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
         <div className="bg-cryo-card border border-slate-700/50 rounded-2xl p-6 shadow-xl">
           <h3 className="text-lg font-semibold text-white mb-6">Fuel vs. Distance (Efficiency Analysis)</h3>
           <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={fuelData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155' }} />
                <Legend />
                <Bar dataKey="distance" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Distance (km)" />
                <Bar dataKey="consumption" fill="#0d9488" radius={[4, 4, 0, 0]} name="Fuel (L)" />
              </BarChart>
            </ResponsiveContainer>
           </div>
         </div>

         <div className="bg-cryo-card border border-slate-700/50 rounded-2xl p-6 shadow-xl flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">AI Implementation Strategy</h3>
              <p className="text-slate-400 text-sm mb-4">
                Phased rollout status for CRYO-LOGIS modules.
              </p>
              
              <div className="space-y-4">
                {[
                  { name: 'Phase 1: Asset & Fleet', status: 'Live', width: '100%', color: 'bg-green-500' },
                  { name: 'Phase 2: Inventory Integration', status: 'Pilot Testing', width: '85%', color: 'bg-yellow-500' },
                  { name: 'Phase 3: Automated Procurement', status: 'Development', width: '40%', color: 'bg-blue-500' },
                ].map((phase, i) => (
                  <div key={i}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-300 font-medium">{phase.name}</span>
                      <span className="text-slate-500">{phase.status}</span>
                    </div>
                    <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${phase.color}`} style={{ width: phase.width }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="mt-6 bg-slate-900/50 p-4 rounded-xl border border-slate-800">
               <div className="flex items-center text-yellow-500 mb-2">
                 <Icons.Alert className="w-4 h-4 mr-2" />
                 <span className="text-sm font-bold">Mitigation Note</span>
               </div>
               <p className="text-xs text-slate-400 italic">
                 "Avoid 'Big Bang' deployment. Current pilot testing on Fleet Management shows 98% stability. Inventory integration requires further data validation before full go-live."
               </p>
            </div>
         </div>
      </div>
    </div>
  );
};