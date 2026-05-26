import { useState } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Layers, Layout, ShieldAlert, LogOut, Code } from 'lucide-react';

// Sahi UI paths jab file direct src mein ho
import Button from './components/ui/Button';
import Card from './components/ui/Card';
import Input from './components/ui/Input';
import Toast from './components/ui/Toast';


export default function Documentation({ onLogout }) {
  const [activeTab, setActiveTab] = useState('Buttons');
  const [showToast, setShowToast] = useState(false);

  const triggerToast = () => {
    setShowToast(true);
  };

  const navItems = [
    { name: 'Buttons', icon: Terminal },
    { name: 'Cards', icon: Layout },
    { name: 'Inputs', icon: Code },
    { name: 'Toasts', icon: ShieldAlert },
  ];

  return (
    <div className="flex min-h-screen bg-[#040406]">
      {/* Luxury Sidebar */}
      <div className="w-72 border-r border-white/5 bg-black/40 backdrop-blur-xl p-6 flex flex-col hidden md:flex sticky top-0 h-screen">
        <div className="flex items-center gap-3 mb-12 px-2">
          <div className="p-2.5 bg-gradient-to-tr from-cyan-500 to-purple-600 rounded-xl shadow-[0_0_20px_rgba(6,182,212,0.3)]">
            <Layers className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-black tracking-wider text-white">NEXE <span className="text-cyan-400">UI</span></h1>
            <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Pro Edition</p>
          </div>
        </div>

        <nav className="flex-1 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.name;
            return (
              <button
                key={item.name}
                onClick={() => setActiveTab(item.name)}
                className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-medium tracking-wide transition-all duration-300 ${
                  isActive 
                    ? 'bg-gradient-to-r from-cyan-500/15 to-transparent text-cyan-400 border-l-2 border-cyan-400 font-bold' 
                    : 'text-gray-400 hover:bg-white/[0.02] hover:text-white'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-400' : 'text-gray-400'}`} />
                {item.name}
              </button>
            );
          })}
        </nav>

        <button 
          onClick={onLogout} 
          className="flex items-center gap-3 px-4 py-3 text-sm text-gray-500 hover:text-red-400 font-medium transition-colors mt-auto border-t border-white/5 pt-4"
        >
          <LogOut className="w-4 h-4" /> Terminate Session
        </button>
      </div>

      {/* Main Framework View Content */}
      <div className="flex-1 p-6 md:p-12 overflow-y-auto">
        <motion.div 
          initial={{ opacity: 0, y: 10 }} 
          animate={{ opacity: 1, y: 0 }} 
          className="max-w-5xl mx-auto space-y-12"
        >
          <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-gradient-to-r from-white/[0.02] to-transparent p-8 rounded-2xl border border-white/5 backdrop-blur-md">
            <div>
              <div className="text-xs font-bold text-cyan-400 uppercase tracking-widest mb-1">Advanced Component Library</div>
              <h1 className="text-3xl font-black text-white tracking-tight">System Core Documentation</h1>
            </div>
            <div className="text-right hidden sm:block">
              <span className="text-xs bg-white/5 border border-white/10 px-3 py-1.5 rounded-full text-gray-400 font-mono">v1.0.0-stable</span>
            </div>
          </header>

          {/* Section: Buttons */}
          <section className="space-y-6">
            <h2 className="text-xl font-bold text-white flex items-center gap-2"><Terminal className="w-5 h-5 text-cyan-400" /> Action Button Architecture</h2>
            <Card description="Interactive action nodes featuring animated states, neon scaling, and variable status layouts.">
              <div className="flex flex-wrap gap-4 py-2">
                <Button variant="primary">Primary System Node</Button>
                <Button variant="secondary">Secondary Action Core</Button>
                <Button variant="glass">Minimalist Glass Component</Button>
              </div>
            </Card>
          </section>

          {/* Section: Cards */}
          <section className="space-y-6">
            <h2 className="text-xl font-bold text-white flex items-center gap-2"><Layout className="w-5 h-5 text-purple-400" /> Structure Container Cards</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card title="Premium Luxury Enterprise" description="High-tier metrics dashboard containing localized glassmorphism styling layers.">
                <div className="mt-4 p-4 rounded-xl bg-cyan-500/5 border border-cyan-500/10 text-xs text-cyan-400 font-mono">
                  STATUS: SECURE // LIFECYCLE OPTIMAL
                </div>
              </Card>
              <Card title="Hardware Core Analytics" description="System telemetry monitoring pipeline node matrix modules.">
                <div className="w-full bg-white/[0.02] rounded-xl h-20 border border-white/5 flex items-center justify-center text-xs text-gray-500 tracking-widest uppercase">
                  Data Feed Idle
                </div>
              </Card>
            </div>
          </section>

          {/* Section: Inputs */}
          <section className="space-y-6">
            <h2 className="text-xl font-bold text-white flex items-center gap-2"><Code className="w-5 h-5 text-blue-400" /> Data Field Inputs</h2>
            <Card description="Secure input shells optimized for reactive state capture.">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <Input label="Secure Database Cluster Identity" type="text" placeholder="Enter node tag ID..." />
                <Input label="Global Firewall Pattern Search" type="search" placeholder="Query attributes..." />
              </div>
            </Card>
          </section>

          {/* Section: Toasts */}
          <section className="space-y-6">
            <h2 className="text-xl font-bold text-white flex items-center gap-2"><ShieldAlert className="w-5 h-5 text-pink-400" /> System Banner Alerts</h2>
            <Card className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h4 className="text-white font-semibold text-sm">State Mutation Notifications</h4>
                <p className="text-gray-400 text-xs mt-0.5">Trigger a global isolated slide-in toast layout node.</p>
              </div>
              <Button variant="secondary" onClick={triggerToast} className="whitespace-nowrap">
                Initialize Banner Notification
              </Button>
            </Card>
          </section>

        </motion.div>
      </div>

      {/* Global Toast Controller */}
      <Toast show={showToast} message="Core architecture action initialized perfectly!" onClose={() => setShowToast(false)} />
    </div>
  );
}