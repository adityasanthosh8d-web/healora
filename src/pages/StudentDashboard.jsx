import { motion } from 'framer-motion';
import { Bell, AlertCircle, BookOpen, MapPin, Phone, Activity, Info, Plus, Heart, ChevronRight } from 'lucide-react';
import ScreenWrapper from '../components/ScreenWrapper';
import { useApp } from '../context/AppContext';

const StudentDashboard = () => {
  const { reset, triggerSOS, navigate } = useApp();

  return (
    <ScreenWrapper title="Heal Desk" showLogout onLogout={reset}>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold">Hello, Alex</h1>
          <div className="status-chip online mt-1">Safe</div>
        </div>
        <div className="relative cursor-pointer hover:opacity-80 transition-opacity">
          <div className="icon-pill icon-pill-md" style={{ background: 'rgba(255,255,255,0.05)' }}>
            <Bell size={20} />
          </div>
          <span className="notif-dot"></span>
        </div>
      </div>

      {/* SOS Button Area */}
      <div className="glass-card" style={{ background: 'rgba(239, 68, 68, 0.08)', borderColor: 'rgba(239, 68, 68, 0.2)', textAlign: 'center', padding: '32px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <motion.button 
          whileTap={{ scale: 0.9 }}
          whileHover={{ scale: 1.05 }}
          className="pulse-red"
          style={{ width: 110, height: 110, background: 'var(--emergency)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16, border: 'none', cursor: 'pointer', boxShadow: '0 10px 25px rgba(239,68,68,0.5)' }}
          onClick={triggerSOS}
        >
          <AlertCircle size={52} color="white" />
        </motion.button>
        <h2 className="text-xl font-bold text-emergency uppercase tracking-wider" style={{ letterSpacing: '1px' }}>Emergency SOS</h2>
        <p className="text-sm text-dim mt-1">Tap for immediate medical assistance</p>
      </div>

      {/* Grid Menu */}
      <div className="grid-2 mt-4">
        <button onClick={() => navigate('library')} className="glass-card flex flex-col items-center gap-3 p-6 text-center interactive">
          <BookOpen size={32} className="text-primary" />
          <span className="font-bold text-sm">First Aid</span>
        </button>
        <button className="glass-card flex flex-col items-center gap-3 p-6 text-center interactive">
          <MapPin size={32} className="text-secondary" />
          <span className="font-bold text-sm">Location</span>
        </button>
        <button className="glass-card flex flex-col items-center gap-3 p-6 text-center interactive">
          <Phone size={32} className="text-success" />
          <span className="font-bold text-sm">Contacts</span>
        </button>
        <button className="glass-card flex flex-col items-center gap-3 p-6 text-center interactive">
          <Activity size={32} className="text-warning" />
          <span className="font-bold text-sm">Settings</span>
        </button>
      </div>

      {/* Quick Guidance */}
      <div className="mt-8">
        <h3 className="font-bold mb-4 flex items-center gap-2">
          <Info size={18} className="text-primary" /> Quick Guidance
        </h3>
        <div className="space-y-3">
          {[
            { title: 'Minor Cuts & Scrapes', icon: <Plus size={18} /> },
            { title: 'Fainting & Dizziness', icon: <Heart size={18} /> }
          ].map((item, i) => (
            <div key={i} className="glass-card interactive p-4 flex items-center justify-between cursor-pointer" style={{ marginBottom: 0 }}>
              <div className="flex items-center gap-3">
                <div className="icon-pill icon-pill-sm icon-pill-primary">{item.icon}</div>
                <span className="text-sm font-medium">{item.title}</span>
              </div>
              <ChevronRight size={18} className="text-dim" />
            </div>
          ))}
        </div>
      </div>
    </ScreenWrapper>
  );
};

export default StudentDashboard;
