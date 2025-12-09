import React, { useState } from 'react';
import { MOCK_TRIPS } from '../services/mockData';
import { Trip, TripStatus } from '../types';
import { analyzeTripRisks } from '../services/geminiService';
import { Icons } from './Icons';
import ReactMarkdown from 'react-markdown'; // Wait, standard libraries only. I'll render text directly or basic format.

export const TripsView: React.FC = () => {
  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null);
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = async (trip: Trip) => {
    setIsAnalyzing(true);
    setAiAnalysis(null);
    try {
      const result = await analyzeTripRisks(trip);
      setAiAnalysis(result);
    } catch (e) {
      setAiAnalysis("Analysis failed.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-8rem)]">
      {/* Trip List */}
      <div className="lg:col-span-1 bg-cryo-card border border-slate-700/50 rounded-2xl shadow-xl overflow-hidden flex flex-col">
        <div className="p-4 border-b border-slate-700/50 bg-slate-900/30">
          <h3 className="text-white font-semibold flex items-center">
            <Icons.Map className="w-4 h-4 mr-2 text-cryo-highlight" />
            Active Manifests
          </h3>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {MOCK_TRIPS.map((trip) => (
            <div 
              key={trip.id}
              onClick={() => { setSelectedTrip(trip); setAiAnalysis(null); }}
              className={`p-4 rounded-xl border cursor-pointer transition-all ${
                selectedTrip?.id === trip.id 
                  ? 'bg-slate-800 border-cryo-accent shadow-[0_0_15px_rgba(13,148,136,0.2)]' 
                  : 'bg-slate-900/50 border-slate-700 hover:border-slate-500'
              }`}
            >
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-mono text-cryo-silver bg-slate-800 px-2 py-1 rounded">{trip.manifestId}</span>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  trip.status === TripStatus.IN_TRANSIT ? 'bg-blue-500/20 text-blue-300' : 'bg-slate-500/20 text-slate-300'
                }`}>
                  {trip.status}
                </span>
              </div>
              <h4 className="text-white font-medium text-sm mb-1">{trip.goodsType}</h4>
              <div className="flex items-center text-xs text-slate-400 mb-2">
                <div className="w-2 h-2 rounded-full bg-cryo-highlight mr-2"></div>
                {trip.origin.split(' ')[0]} 
                <span className="mx-2">→</span> 
                {trip.destination.split(' ')[0]}
              </div>
              <div className="flex justify-between items-end border-t border-slate-800 pt-2 mt-2">
                <div className="flex flex-col">
                   <span className="text-[10px] text-slate-500">TEMP</span>
                   <span className={`text-sm font-bold ${
                     Math.abs(trip.currentTemp - trip.targetTemp) > 2 ? 'text-red-400' : 'text-green-400'
                   }`}>
                     {trip.currentTemp}°C
                   </span>
                </div>
                <div className="flex flex-col text-right">
                   <span className="text-[10px] text-slate-500">TRUCK</span>
                   <span className="text-sm font-mono text-slate-300">{trip.truckId}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detail View */}
      <div className="lg:col-span-2 flex flex-col gap-6">
        {selectedTrip ? (
          <>
            <div className="bg-cryo-card border border-slate-700/50 rounded-2xl shadow-xl p-6 relative overflow-hidden">
               <div className="absolute top-0 right-0 p-4 opacity-10">
                 <Icons.Cooling className="w-32 h-32 text-cryo-highlight" />
               </div>
               
               <div className="relative z-10">
                 <div className="flex justify-between items-start mb-6">
                   <div>
                      <h2 className="text-2xl font-bold text-white mb-1">Trip Details: {selectedTrip.id}</h2>
                      <p className="text-slate-400 flex items-center text-sm">
                        <Icons.Fleet className="w-4 h-4 mr-1" /> Driver: {selectedTrip.driverId} • ETA: {new Date(selectedTrip.eta).toLocaleDateString()}
                      </p>
                   </div>
                   <button 
                     onClick={() => handleAnalyze(selectedTrip)}
                     disabled={isAnalyzing}
                     className="bg-gradient-to-r from-cryo-accent to-teal-700 hover:from-cryo-highlight hover:to-teal-600 text-white px-4 py-2 rounded-lg font-medium text-sm flex items-center shadow-lg transition-all disabled:opacity-50"
                   >
                     {isAnalyzing ? (
                       <span className="animate-spin mr-2">⟳</span>
                     ) : (
                       <Icons.Activity className="w-4 h-4 mr-2" />
                     )}
                     {isAnalyzing ? 'Analyzing Risks...' : 'Run AI Risk Analysis'}
                   </button>
                 </div>

                 <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
                      <p className="text-xs text-slate-500 uppercase">Target Temp</p>
                      <p className="text-xl font-mono text-white">{selectedTrip.targetTemp}°C</p>
                    </div>
                    <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
                      <p className="text-xs text-slate-500 uppercase">Current Temp</p>
                      <p className={`text-xl font-mono ${Math.abs(selectedTrip.currentTemp - selectedTrip.targetTemp) > 2 ? 'text-red-400 animate-pulse' : 'text-green-400'}`}>
                        {selectedTrip.currentTemp}°C
                      </p>
                    </div>
                     <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
                      <p className="text-xs text-slate-500 uppercase">Fuel Used</p>
                      <p className="text-xl font-mono text-yellow-400">{selectedTrip.fuelConsumption} L</p>
                    </div>
                 </div>

                 {/* AI Output Section */}
                 {aiAnalysis && (
                   <div className="mt-6 bg-slate-900 border border-cryo-accent/30 rounded-xl p-6 animate-fade-in relative">
                      <div className="absolute top-0 left-0 w-1 h-full bg-cryo-accent rounded-l-xl"></div>
                      <h4 className="text-cryo-highlight font-bold flex items-center mb-3">
                        <Icons.Alert className="w-4 h-4 mr-2" />
                        Gemini Insight
                      </h4>
                      <div className="text-sm text-slate-300 whitespace-pre-line leading-relaxed font-mono">
                        {aiAnalysis}
                      </div>
                   </div>
                 )}
               </div>
            </div>

            {/* Simulated Real-time Log Feed */}
            <div className="flex-1 bg-cryo-card border border-slate-700/50 rounded-2xl shadow-xl p-6 overflow-hidden flex flex-col">
              <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider text-slate-400">IoT Sensor Stream</h3>
              <div className="overflow-y-auto space-y-2 pr-2 custom-scrollbar">
                {[...selectedTrip.logs].reverse().map((log, idx) => (
                  <div key={idx} className="flex justify-between items-center text-xs p-2 rounded hover:bg-slate-800 border-b border-slate-800/50">
                    <span className="text-slate-500 font-mono">{new Date(log.timestamp).toLocaleTimeString()}</span>
                    <span className="text-slate-400 font-mono flex items-center">
                       <Icons.Map className="w-3 h-3 mr-1 opacity-50"/> 
                       {log.location?.lat.toFixed(4)}, {log.location?.lng.toFixed(4)}
                    </span>
                    <span className={`font-bold font-mono ${
                      Math.abs(log.value - selectedTrip.targetTemp) > 2 ? 'text-red-400' : 'text-green-400'
                    }`}>
                      {log.value.toFixed(1)}°C
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : (
          <div className="h-full flex items-center justify-center text-slate-500 bg-cryo-card border border-slate-700/50 rounded-2xl">
            <div className="text-center">
              <Icons.Map className="w-12 h-12 mx-auto mb-4 opacity-20" />
              <p>Select a Manifest to view details</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};