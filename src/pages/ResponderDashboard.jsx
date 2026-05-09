import { motion } from 'framer-motion';
import { Activity, AlertCircle, Heart, MapPin, Clock, Phone, FileText } from 'lucide-react';
import ScreenWrapper from '../components/ScreenWrapper';
import { useApp } from '../context/AppContext';

const ResponderDashboard = () => {
  const { reset } = useApp();
  
  return (
    <ScreenWrapper title="Responder Dashboard" showLogout onLogout={reset}>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold">Medic Alpha</h1>
          <div className="status-chip online mt-1">Available</div>
        </div>
        <div className="icon-pill icon-pill-md icon-pill-success">
          <Activity size={24} />
        </div>
      </div>

      <div className="mb-8">
        <h3 className="font-bold flex items-center gap-2 mb-4">
          <AlertCircle size={18} className="text-emergency" /> Active Alerts
        </h3>
        
        <motion.div 
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="glass-card border-emergency"
          style={{ background: 'rgba(239, 68, 68, 0.05)', position: 'relative' }}
        >
          <div className="flex justify-between items-start mb-4">
            <div className="flex items-center gap-3">
              <div className="icon-pill icon-pill-md icon-pill-solid-emergency pulse-red">
                <Heart size={20} />
              </div>
              <div>
                <h4 className="font-bold text-lg mb-0">Severe Breathing Difficulty</h4>
                <p className="text-xs text-dim">Patient: Alex (ST-889)</p>
              </div>
            </div>
            <span className="badge badge-emergency">Urgent</span>
          </div>
          
          <div className="space-y-2 mb-6">
            <div className="flex items-center gap-2 text-sm text-dim">
              <MapPin size={16} className="text-primary" /> <span>Main Library, Floor 2, Zone B</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-dim">
              <Clock size={16} className="text-primary" /> <span>Received: 2m 45s ago</span>
            </div>
          </div>

          <div className="flex gap-3">
            <button className="btn btn-primary flex-1 py-3" onClick={() => alert('Dispatching Team Alpha...')}>Accept Dispatch</button>
            <button className="btn btn-outline" style={{ width: 'auto', padding: '12px 16px' }}><Phone size={20} /></button>
          </div>
        </motion.div>
      </div>

      <div>
        <h3 className="font-bold mb-4 flex items-center gap-2">
          <FileText size={18} className="text-info" /> Recent Incident Reports
        </h3>
        <div className="space-y-3">
          {[
            { id: 'INC-992', issue: 'Minor Fall', status: 'Logged', time: '10:45 AM', statusColor: 'text-info' },
            { id: 'INC-991', issue: 'Allergic Reaction', status: 'Verified', time: '09:12 AM', statusColor: 'text-success' }
          ].map((inc, i) => (
            <div key={i} className="glass-card interactive p-4 flex items-center justify-between" style={{ marginBottom: 0 }}>
              <div>
                <p className="text-xs font-bold text-dim mb-1">{inc.id}</p>
                <h4 className="text-sm font-bold m-0">{inc.issue}</h4>
              </div>
              <div className="text-right">
                <p className={`text-xs font-bold ${inc.statusColor} mb-1 uppercase tracking-wider`}>{inc.status}</p>
                <p className="text-xs text-dim m-0">{inc.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </ScreenWrapper>
  );
};

export default ResponderDashboard;
