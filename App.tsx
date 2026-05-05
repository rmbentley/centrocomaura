/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Sidebar } from './components/Sidebar.tsx';
import { Dashboard } from './components/Dashboard.tsx';
import { useBuildingData } from './hooks/useBuildingData.ts';
import { motion, AnimatePresence } from 'motion/react';
import { DeviceGrid } from './components/DeviceGrid.tsx';
import { EnergyChart } from './components/EnergyChart.tsx';
import { FloorPlan } from './components/FloorPlan.tsx';
import { SecurityDashboard } from './components/SecurityDashboard.tsx';
import { ExternalDataStream } from './components/ExternalDataStream.tsx';
import { Modal } from './components/Modal.tsx';
import { Activity, Shield, Zap, Cpu, MapPin, Bell, AlertTriangle, CheckCircle, Info, Menu, X } from 'lucide-react';
import { cn } from './lib/utils.ts';

type ModalType = 'default' | 'diagnostics' | 'lockdown' | 'energy' | 'device' | 'surveillance';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [modalContent, setModalContent] = useState<{ 
    isOpen: boolean; 
    title: string; 
    content: string;
    type: ModalType;
  }>({
    isOpen: false,
    title: '',
    content: '',
    type: 'default'
  });
  const { stats, devices, insights, events, resolveEvent, resolveInsight } = useBuildingData();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const openOptions = (title: string, optionsLabel: string = "Standard System Parameters", type: ModalType = 'default') => {
    setModalContent({
      isOpen: true,
      title: title,
      content: `Accessing ${optionsLabel}. Biometric verification complete. Aura Intelligence Core ready for input sequence.`,
      type: type
    });
  };

  const [thermalEnabled, setThermalEnabled] = useState(false);
  const [objectRecogEnabled, setObjectRecogEnabled] = useState(true);
  const [selectedFloor, setSelectedFloor] = useState('Level 12');
  const [setpoint, setSetpoint] = useState(22.0);
  const [energyLoads, setEnergyLoads] = useState([74, 42, 68, 92]);

  const renderModalContent = () => {
    switch (modalContent.type) {
      case 'diagnostics':
        return (
          <div className="space-y-4">
            <div className="p-3 bg-brand-accent/10 border border-brand-accent/20 rounded-md">
              <div className="flex items-center gap-2 mb-2">
                <Cpu className="w-4 h-4 text-brand-accent animate-pulse" />
                <span className="text-xs font-bold text-white uppercase font-mono">Kernel Diagnostic Run :: {Math.random().toString(16).toUpperCase().substring(2, 6)}</span>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-[10px] font-mono">
                  <span className="text-slate-500">MEMORY LOAD</span>
                  <span className="text-emerald-400">{Math.round(40 + Math.random() * 10)}%</span>
                </div>
                <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500" style={{ width: '42%' }} />
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-2">
              {['Storage Integrity', 'Neural Bridge', 'I/O Protocols', 'Entropy Pool'].map(check => (
                <div key={check} className="flex items-center justify-between p-2 border border-slate-800 rounded bg-white/5">
                  <span className="text-[10px] text-slate-300 uppercase">{check}</span>
                  <span className="text-[9px] text-emerald-500 font-bold uppercase">Nominal</span>
                </div>
              ))}
            </div>
          </div>
        );
      case 'lockdown':
        return (
          <div className="space-y-6">
            <div className="flex flex-col items-center justify-center py-4 border-2 border-rose-500/20 rounded-lg bg-rose-500/5">
              <Shield className="w-12 h-12 text-rose-500 mb-2 animate-pulse" />
              <h4 className="text-rose-500 font-bold uppercase tracking-widest text-sm">Priority Alarm State</h4>
              <p className="text-[10px] text-rose-400/60 font-mono mt-1">CODE: DELTA_UNIFORM_1</p>
            </div>
            <div className="space-y-3">
              <div className="p-3 bg-rose-500/10 border border-rose-500/30 rounded flex items-center justify-between">
                <div>
                  <span className="block text-white text-xs font-bold">External Gate Lockdown</span>
                  <span className="text-[9px] text-rose-400 uppercase font-mono tracking-tighter">Requires Level 4 override</span>
                </div>
                <button className="px-3 py-1 bg-rose-600 hover:bg-rose-500 text-white text-[10px] font-bold rounded transition-colors uppercase">Execute</button>
              </div>
              <div className="p-3 bg-rose-500/10 border border-rose-500/30 rounded flex items-center justify-between">
                <div>
                  <span className="block text-white text-xs font-bold">HVAC Recirculation Kill</span>
                  <span className="text-[9px] text-rose-400 uppercase font-mono tracking-tighter">Biological Contaminant Shield</span>
                </div>
                <button className="px-3 py-1 bg-rose-600 hover:bg-rose-500 text-white text-[10px] font-bold rounded transition-colors uppercase">Execute</button>
              </div>
            </div>
          </div>
        );
      case 'surveillance':
        return (
          <div className="space-y-4">
            <div className={cn(
              "aspect-video rounded-lg border border-slate-800 relative overflow-hidden group transition-all duration-500",
              thermalEnabled ? "bg-purple-900/40" : "bg-black"
            )}>
              <div className="absolute inset-0 opacity-20 pointer-events-none">
                <div className="w-full h-1 bg-emerald-500/20 absolute top-1/2 -translate-y-1/2 animate-scan" />
              </div>
              <div className="absolute top-2 left-2 text-[8px] bg-red-600 px-1 font-bold z-10 text-white font-mono uppercase tracking-tighter">LIVE :: {thermalEnabled ? 'THERMAL_MODE' : 'REC_POV_ACTIVE'}</div>
              <div className="w-full h-full flex flex-col items-center justify-center">
                 {thermalEnabled ? (
                   <div className="w-16 h-24 bg-orange-400/40 blur-xl animate-pulse rounded-full" />
                 ) : (
                   <Activity className="w-8 h-8 text-slate-800" />
                 )}
                 {objectRecogEnabled && (
                   <div className="absolute border-2 border-emerald-500/50 w-24 h-32 rounded flex items-start justify-end p-1">
                      <span className="text-[8px] text-emerald-400 bg-black/80 font-mono">HUMAN_01: 98%</span>
                   </div>
                 )}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button 
                onClick={() => setObjectRecogEnabled(!objectRecogEnabled)}
                className={cn(
                  "p-3 border rounded transition-all text-left group",
                  objectRecogEnabled ? "bg-emerald-500/10 border-emerald-500/30" : "bg-slate-900 border-slate-800"
                )}
              >
                <span className="text-[9px] text-slate-500 block uppercase font-bold tracking-widest mb-1">Object Recognition</span>
                <span className={cn("text-xs font-mono", objectRecogEnabled ? "text-emerald-400" : "text-slate-400")}>
                  {objectRecogEnabled ? 'ENABLED' : 'DISABLED'}
                </span>
              </button>
              <button 
                onClick={() => setThermalEnabled(!thermalEnabled)}
                className={cn(
                  "p-3 border rounded transition-all text-left",
                  thermalEnabled ? "bg-orange-500/10 border-orange-500/30" : "bg-slate-900 border-slate-800"
                )}
              >
                <span className="text-[9px] text-slate-500 block uppercase font-bold tracking-widest mb-1">Thermal View</span>
                <span className={cn("text-xs font-mono", thermalEnabled ? "text-orange-400" : "text-slate-400")}>
                  {thermalEnabled ? 'ACTIVE' : 'OFF'}
                </span>
              </button>
            </div>
          </div>
        );
      case 'energy':
        return (
          <div className="space-y-4">
            <div className="p-4 bg-slate-900 border border-slate-800 rounded-lg">
              <div className="flex items-center justify-between mb-4">
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-white uppercase tracking-widest">Load Balancing Matrix</span>
                  <span className="text-[9px] text-slate-500 font-mono uppercase">AI Dynamic Re-distribution</span>
                </div>
                <Zap className="w-4 h-4 text-brand-accent h-4 w-4" />
              </div>
              <div className="space-y-4">
                {[
                  { name: 'HVAC Systems', key: 0 },
                  { name: 'Lighting Grid', key: 1 },
                  { name: 'Elevator Bank', key: 2 },
                  { name: 'Server Rack B', key: 3 }
                ].map((system) => (
                  <div key={system.name} className="space-y-2">
                    <div className="flex justify-between text-[10px] uppercase font-mono">
                      <span className="text-slate-400">{system.name}</span>
                      <span className="text-white font-bold">{energyLoads[system.key]}%</span>
                    </div>
                    <div className="relative h-2 bg-slate-800 rounded-full overflow-hidden group">
                      <input 
                        type="range"
                        min="0"
                        max="100"
                        value={energyLoads[system.key]}
                        onChange={(e) => {
                          const newLoads = [...energyLoads];
                          newLoads[system.key] = parseInt(e.target.value);
                          setEnergyLoads(newLoads);
                        }}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                      />
                      <motion.div 
                        initial={false}
                        animate={{ width: `${energyLoads[system.key]}%` }}
                        className="h-full bg-brand-accent group-hover:bg-blue-400 transition-colors" 
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2 p-2 bg-blue-500/5 rounded border border-blue-500/10 text-[10px] text-blue-300 italic font-mono">
              <Activity className="w-3 h-3 shrink-0" />
              Adjusting sliders will trigger recursive load checks...
            </div>
          </div>
        );
      case 'device':
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Select Campus Node</label>
              <div className="grid grid-cols-3 gap-2">
                {['AA Block', 'ATI Lab', 'LLC Library', 'Senate House', 'AP Building', 'GSA Hall'].map(node => (
                  <button 
                    key={node}
                    onClick={() => setSelectedFloor(node)}
                    className={cn(
                      "py-2 text-[10px] font-bold uppercase rounded border transition-all",
                      selectedFloor === node ? "bg-brand-accent text-white border-brand-accent" : "bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-600"
                    )}
                  >
                    {node}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 bg-slate-950 border border-slate-800 rounded-lg">
              <div className="flex items-center justify-between mb-4">
                <div className="flex flex-col">
                  <span className="text-[10px] text-slate-500 uppercase font-mono">NODE TELEMETRY :: {selectedFloor.toUpperCase()}</span>
                  <span className="text-sm font-bold text-white uppercase tracking-widest">Atmospheric Profile</span>
                </div>
                <div className="px-2 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded text-[10px] text-emerald-400 font-mono">NOMINAL</div>
              </div>

              <div className="space-y-4">
                {[
                  { label: 'Ambient Temp', val: (stats.avgTemperature + (Math.random() - 0.5)).toFixed(1), unit: '°C' },
                  { label: 'Humidity', val: 42 + Math.floor(Math.random() * 5), unit: '%' },
                  { label: 'CO2 Density', val: stats.airQuality + 320, unit: 'ppm' },
                  { label: 'Static Pressure', val: 101.4, unit: 'kPa' },
                ].map(metric => (
                  <div key={metric.label} className="flex items-center justify-between p-2 border border-slate-800/50 bg-white/5 rounded">
                    <span className="text-[10px] text-slate-400 uppercase font-bold">{metric.label}</span>
                    <span className="text-xs text-white font-mono">{metric.val}{metric.unit}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 bg-slate-950 border border-slate-800 rounded-lg">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] text-slate-500 uppercase font-mono">Target Setpoint</span>
                <span className="text-xs text-white font-mono">{setpoint.toFixed(1)}°C</span>
              </div>
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden relative group">
                <input 
                  type="range"
                  min="16"
                  max="32"
                  step="0.5"
                  value={setpoint}
                  onChange={(e) => setSetpoint(parseFloat(e.target.value))}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                />
                <div 
                  className="absolute top-0 bottom-0 w-1 bg-white z-10 transition-all pointer-events-none" 
                  style={{ left: `${((setpoint - 16) / 16) * 100}%` }}
                />
                <div className="h-full bg-gradient-to-r from-blue-500 via-emerald-500 to-rose-500 w-full opacity-60" />
              </div>
            </div>
          </div>
        );
      default:
        return (
          <div className="space-y-4">
            <p className="text-sm font-mono text-slate-300 leading-relaxed">
              {modalContent.content}
            </p>
            <div className="grid grid-cols-2 gap-3">
              {[1, 2, 3, 4].map(idx => (
                <button 
                  key={idx}
                  className="flex flex-col p-3 border border-slate-800 rounded hover:border-brand-accent transition-colors bg-white/5 text-left"
                >
                  <span className="text-[10px] text-slate-500 uppercase tracking-widest">Option Group 0{idx}</span>
                  <span className="text-xs text-white">Subsystem Parameter Δ</span>
                </button>
              ))}
            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen w-full bg-brand-bg overflow-hidden technical-grid">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onOpenSettings={() => openOptions("System Configuration", "Advanced Registry Settings", "diagnostics")} 
        isOpen={isSidebarOpen}
        onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
        isCollapsed={isSidebarCollapsed}
        onCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
      />
      
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-14 border-b border-slate-800 bg-brand-panel flex items-center justify-between px-4 lg:px-6 shrink-0 z-30">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 -ml-2 text-slate-500 hover:text-white lg:hidden"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h2 className="text-sm font-semibold tracking-tight text-white uppercase hidden sm:block">
              Aura <span className="text-brand-accent font-mono text-xs">v4.2.0-PRO</span>
            </h2>
            <div className={cn(
              "px-2 py-0.5 border text-[9px] uppercase tracking-wider font-bold rounded",
              stats.securityStatus === 'secure' ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" : "bg-rose-500/10 border-rose-500/20 text-rose-400 animate-pulse"
            )}>
              System {stats.securityStatus === 'secure' ? 'Healthy' : 'Alert'}
            </div>
          </div>
          
          <div className="flex items-center gap-6 text-xs font-mono text-slate-400">
            <div className="flex flex-col items-end">
              <span className="text-[10px] text-slate-500 uppercase font-sans leading-none mb-1">Local Time</span>
              <span className="text-white leading-none">{new Date(stats.lastUpdated).toLocaleTimeString()}</span>
            </div>
            <div className="h-8 w-px bg-slate-800" />
            <div className="flex flex-col items-end">
              <span className="text-[10px] text-slate-500 uppercase font-sans leading-none mb-1">External Temp</span>
              <span className="text-brand-accent leading-none">{(stats.avgTemperature + 2.4).toFixed(1)}°C</span>
            </div>
            <button 
              onClick={() => openOptions("Emergency Protocols", "Full Building Lockdown Sequence", "lockdown")}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 rounded border border-slate-700 text-[10px] font-sans text-slate-200 transition-all uppercase font-bold tracking-wider"
            >
              Emergency Override
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto custom-scrollbar p-4 lg:p-6 bg-brand-bg">
          <div className="max-w-7xl mx-auto">
            <AnimatePresence mode="wait">
              {activeTab === 'dashboard' && (
                <motion.div
                  key="dashboard"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-4"
                >
                  <Dashboard stats={stats} devices={devices} insights={insights} onOpenOptions={openOptions} />
                </motion.div>
              )}

            {activeTab === 'nodes' && (
              <motion.div
                key="nodes"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-display text-white uppercase tracking-wider">Campus Intel Explorer</h3>
                    <p className="text-xs text-slate-500 font-mono">Select a campus sector to view localized telemetry</p>
                  </div>
                  <div className="flex gap-2">
                    <div className="px-3 py-1 bg-brand-accent/5 border border-brand-accent/20 rounded-full flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-accent animate-pulse" />
                      <span className="text-[10px] text-brand-accent font-mono">14 ACTIVE NODES</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {['AA', 'AB', 'AC', 'LLC', 'SE', 'GSA', 'ATI', 'MS', 'BB', 'AP', 'AQA', 'BK'].map((code) => {
                    const nodeData = devices.find(d => d.id.startsWith(code));
                    return (
                      <div 
                        key={code} 
                        className="glass-card p-4 group hover:border-brand-accent transition-all cursor-pointer bg-slate-900/40 relative overflow-hidden" 
                        onClick={() => openOptions(`${code} Node Analysis`, `Deep Level Telemetry for ${code}`, 'device')}
                      >
                         <div className="absolute top-0 right-0 p-1 opacity-20 group-hover:opacity-100 transition-opacity">
                            <MapPin className="w-3 h-3 text-brand-accent" />
                         </div>
                         <div className="flex items-center justify-between mb-3">
                            <span className="text-lg font-display text-white tracking-tighter">{code}</span>
                            <div className="px-1.5 py-0.5 bg-brand-accent/10 border border-brand-accent/20 rounded text-[8px] text-brand-accent font-mono">SYNCED</div>
                         </div>
                         <div className="space-y-2">
                            <div className="flex justify-between text-[9px] text-slate-500 uppercase font-mono">
                               <span>TEMP</span>
                               <span className="text-white">{(21 + Math.random()).toFixed(1)}°C</span>
                            </div>
                            <div className="flex justify-between text-[9px] text-slate-500 uppercase font-mono">
                               <span>HVAC LOAD</span>
                               <span className="text-white">{Math.floor(Math.random() * 40) + 30}%</span>
                            </div>
                            <div className="h-0.5 w-full bg-slate-800 rounded-full mt-2 overflow-hidden">
                               <div 
                                 className="h-full bg-brand-accent transition-all duration-1000" 
                                 style={{ width: `${Math.floor(Math.random() * 100)}%` }} 
                               />
                            </div>
                         </div>
                      </div>
                    );
                  })}
                </div>
                
                <div className="mt-8">
                   <FloorPlan />
                </div>
              </motion.div>
            )}

            {activeTab === 'alerts' && (
              <motion.div
                key="alerts"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h3 className="text-2xl font-display text-white uppercase tracking-widest">Alert Response Center</h3>
                    <p className="text-xs text-slate-500 font-mono">Central interface for addressing campus-wide anomalies</p>
                  </div>
                  <div className="flex gap-4">
                    <div className="px-4 py-2 bg-rose-500/10 border border-rose-500/20 rounded-lg flex items-center gap-3">
                      <AlertTriangle className="w-5 h-5 text-rose-500" />
                      <div className="flex flex-col">
                        <span className="text-[10px] text-rose-400 font-mono leading-none">HIGH PRIORITY</span>
                        <span className="text-lg font-display text-white leading-tight">{insights.filter(i => i.severity === 'high').length + events.filter(e => e.severity === 'high').length}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6">
                  <div className="space-y-4">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                       <Bell className="w-3 h-3" />
                       Active Intelligence Insights
                    </h4>
                    {insights.length === 0 ? (
                      <div className="p-12 border-2 border-dashed border-slate-800 rounded-xl flex flex-col items-center justify-center text-slate-600">
                        <CheckCircle className="w-8 h-8 mb-2 opacity-20" />
                        <p className="text-xs uppercase font-mono tracking-widest">No pending insights. System optimized.</p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {insights.map((insight) => (
                          <div key={insight.id} className="glass-card p-4 bg-slate-950/40 border-l-4 border-l-brand-accent transition-all hover:bg-slate-900 group">
                            <div className="flex justify-between items-start mb-2">
                              <div className="px-2 py-0.5 bg-brand-accent/10 rounded text-[8px] text-brand-accent font-bold uppercase">{insight.category}</div>
                              <span className="text-[8px] text-slate-500 font-mono">{new Date(insight.timestamp).toLocaleTimeString()}</span>
                            </div>
                            <h5 className="text-sm font-bold text-white mb-1">{insight.title}</h5>
                            <p className="text-xs text-slate-400 mb-4 leading-relaxed">{insight.description}</p>
                            <button 
                              onClick={() => resolveInsight(insight.id)}
                              className="w-full py-2 bg-brand-accent text-black text-[10px] font-bold uppercase rounded hover:bg-white transition-all opacity-0 group-hover:opacity-100"
                            >
                              Acknowledge & Dismiss
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="space-y-4">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                       <Shield className="w-3 h-3" />
                       Security Vector Anomalies
                    </h4>
                    {events.length === 0 ? (
                      <div className="p-12 border-2 border-dashed border-slate-800 rounded-xl flex flex-col items-center justify-center text-slate-600">
                        <CheckCircle className="w-8 h-8 mb-2 opacity-20" />
                        <p className="text-xs uppercase font-mono tracking-widest">No security anomalies detected.</p>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {events.map((event) => (
                          <div 
                            key={event.id} 
                            className={cn(
                              "p-3 border rounded-lg flex items-center justify-between transition-all group",
                              event.severity === 'high' ? "bg-rose-500/5 border-rose-500/20" : "bg-slate-950/40 border-slate-800"
                            )}
                          >
                            <div className="flex items-center gap-4">
                              <div className={cn(
                                "w-1 h-10 rounded-full",
                                event.severity === 'high' ? "bg-rose-500" : event.severity === 'medium' ? "bg-amber-500" : "bg-slate-600"
                              )} />
                              <div>
                                <div className="flex items-center gap-2 mb-1">
                                  <span className="text-[8px] text-slate-500 font-mono">{new Date(event.timestamp).toLocaleTimeString()}</span>
                                  <span className="text-[8px] px-1.5 py-0.5 bg-slate-800 rounded text-slate-400 font-bold uppercase">{event.location}</span>
                                </div>
                                <div className="text-xs text-white font-medium">{event.message}</div>
                              </div>
                            </div>
                            <button 
                              onClick={() => resolveEvent(event.id)}
                              className="px-4 py-2 border border-slate-700 hover:border-white rounded text-[9px] text-slate-400 hover:text-white uppercase font-bold transition-all"
                            >
                              Log as Resolved
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'stream' && (
              <motion.div
                key="stream"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
              >
                <ExternalDataStream />
              </motion.div>
            )}

            {activeTab === 'neural' && (
              <motion.div
                key="neural"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h3 className="text-2xl font-display text-white uppercase tracking-widest">Cortex Neural Link</h3>
                    <p className="text-xs text-slate-500 font-mono">Quantum-Weighted Distribution Subsystem</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex flex-col items-end">
                      <span className="text-[9px] text-slate-500 uppercase font-mono">Sync Latency</span>
                      <span className="text-xs text-brand-accent font-mono">1.2ms</span>
                    </div>
                    <Cpu className="w-8 h-8 text-brand-accent animate-pulse" />
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="glass-card p-6 bg-slate-900/60 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-accent to-transparent opacity-50" />
                    <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-4">Neural Weight Matrix</h4>
                    <div className="space-y-4">
                      {['Linguistic Processing', 'Spatial Awareness', 'Thermal Prediction', 'Security Heuristics'].map((layer, i) => (
                        <div key={layer} className="space-y-2">
                          <div className="flex justify-between text-[10px] font-mono uppercase">
                            <span className="text-slate-400">{layer}</span>
                            <span className="text-brand-accent">98.{i}2%</span>
                          </div>
                          <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${80 + i * 5}%` }}
                              className="h-full bg-brand-accent"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="glass-card p-6 border-brand-accent/20 bg-brand-accent/5">
                    <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-4">Real-time Inference Feed</h4>
                    <div className="space-y-3 font-mono text-[10px]">
                      {[
                        { time: 'T-0.2s', msg: 'Re-calculating temperature gradients for AA Block...' },
                        { time: 'T-1.4s', msg: 'Optimization successful: Energy load shifted to South Grid.' },
                        { time: 'T-2.1s', msg: 'Pattern detected: Unexpected occupancy increase in LLC.' },
                        { time: 'T-3.8s', msg: 'Neural handshake confirmed with Satellite Node 04.' },
                      ].map((log, i) => (
                        <div key={i} className="flex gap-3 text-slate-400">
                          <span className="text-brand-accent shrink-0">{log.time}</span>
                          <span className="leading-tight">{log.msg}</span>
                        </div>
                      ))}
                      <div className="flex items-center gap-2 text-emerald-400 animate-pulse mt-4">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        <span>LISTENING FOR NEW TELEMETRY...</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-slate-950 border border-slate-800 rounded-lg">
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-bold text-white uppercase tracking-widest">Global Synaptic Load</span>
                    <span className="text-xs text-brand-accent font-mono">4.2 TFLOPS</span>
                  </div>
                  <div className="grid grid-cols-12 gap-1 h-32 items-end">
                    {Array.from({ length: 48 }).map((_, i) => (
                      <motion.div 
                        key={i}
                        animate={{ height: [`${20 + Math.random() * 60}%`, `${10 + Math.random() * 80}%`, `${30 + Math.random() * 50}%`] }}
                        transition={{ duration: 2, repeat: Infinity, delay: i * 0.05 }}
                        className={cn(
                          "w-full bg-brand-accent/40 rounded-t-sm",
                          i % 4 === 0 && "bg-brand-accent"
                        )}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'security' && (
              <motion.div
                key="security"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
              >
                <SecurityDashboard stats={stats} events={events} onOpenOptions={(title, label, type) => openOptions(title, label, type as ModalType)} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </main>

    <Modal 
      isOpen={modalContent.isOpen} 
      onClose={() => setModalContent(prev => ({ ...prev, isOpen: false }))} 
      title={modalContent.title}
    >
      {renderModalContent()}
    </Modal>
  </div>
);
}
