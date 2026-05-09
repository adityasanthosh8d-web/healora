import { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, FileText, CheckCircle2, AlertTriangle, Users } from 'lucide-react';
import ScreenWrapper from '../components/ScreenWrapper';
import { useApp } from '../context/AppContext';

const StaffDashboard = () => {
  const { reset } = useApp();
  const [view, setView] = useState('overview'); // overview, log
  
  return (
    <ScreenWrapper title="Staff Console" showLogout onLogout={reset}>
      {view === 'overview' ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold">Campus Security</h1>
              <div className="status-chip online mt-1">Active Patrol</div>
            </div>
            <div className="icon-pill icon-pill-md icon-pill-secondary">
              <Shield size={24} />
            </div>
          </div>

          <div className="grid-2 mb-8">
            <div className="glass-card flex flex-col items-center gap-2 p-5 text-center mb-0 border-secondary">
              <span className="text-3xl font-bold text-white">0</span>
              <span className="text-xs text-dim font-bold uppercase tracking-wider">Active Incidents</span>
            </div>
            <div className="glass-card flex flex-col items-center gap-2 p-5 text-center mb-0">
              <span className="text-3xl font-bold text-white">12</span>
              <span className="text-xs text-dim font-bold uppercase tracking-wider">Logged Today</span>
            </div>
          </div>

          <button className="btn btn-primary" style={{ background: 'linear-gradient(135deg, var(--secondary), #be185d)' }} onClick={() => setView('log')}>
            <FileText size={20} /> Create Post-Treatment Log
          </button>

          <div className="mt-8">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <AlertTriangle size={18} className="text-warning" /> Safety Alerts
            </h3>
            <div className="glass-card" style={{ background: 'rgba(245, 158, 11, 0.05)', borderColor: 'rgba(245, 158, 11, 0.2)' }}>
              <p className="text-sm">Wet floors reported in Science Wing, level 2. Maintenance team has been notified.</p>
            </div>
          </div>
        </motion.div>
      ) : (
        <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
          <div className="mb-6 flex items-center gap-3">
            <button className="header-icon-btn" onClick={() => setView('overview')}><ChevronLeft size={20} /></button>
            <h2 className="m-0 text-xl font-bold">Post-Treatment Log</h2>
          </div>
          
          <form onSubmit={(e) => { e.preventDefault(); alert('Log Submitted!'); setView('overview'); }}>
            <label className="label">Student ID</label>
            <input className="input-field" type="text" placeholder="e.g. ST-889" required />
            
            <label className="label">Incident Type</label>
            <select className="select-field" required>
              <option value="">Select type...</option>
              <option value="injury">Physical Injury</option>
              <option value="medical">Medical Emergency</option>
              <option value="mental">Mental Health</option>
            </select>
            
            <label className="label">Description & Treatment</label>
            <textarea className="input-field" rows="4" placeholder="Detail the incident and care provided..." required></textarea>
            
            <label className="label">Follow-up Required</label>
            <select className="select-field">
              <option value="no">No</option>
              <option value="yes">Yes - Internal</option>
              <option value="external">Yes - External Medical</option>
            </select>

            <button type="submit" className="btn btn-primary mt-4">
              <CheckCircle2 size={20} /> Submit Log
            </button>
          </form>
        </motion.div>
      )}
    </ScreenWrapper>
  );
};

import { ChevronLeft } from 'lucide-react';

export default StaffDashboard;
