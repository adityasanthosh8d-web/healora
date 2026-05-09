import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Activity, Heart, AlertCircle, Clock, CheckCircle2, Info, XCircle } from 'lucide-react';
import FloatingComponent from './FloatingComponent';
import { useApp } from '../context/AppContext';

const SOSActive = ({ onCancel }) => {
  const { isAGMode, toggleAGMode } = useApp();
  const [status, setStatus] = useState('dispatching');
  const [countdown, setCountdown] = useState(5);
  const [disoriented, setDisoriented] = useState(false);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setStatus('en-route');
    }
  }, [countdown]);

  useEffect(() => {
    if (isAGMode) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setDisoriented(true);
      const timer = setTimeout(() => setDisoriented(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [isAGMode]);

  const instructions = isAGMode ? [
    { text: "Secure yourself to a fixed structure immediately.", icon: <Shield size={14} /> },
    { text: "Move slowly to avoid internal fluid shifts.", icon: <Activity size={14} /> },
    { text: "Keep head stationary if dizzy or disoriented.", icon: <Heart size={14} /> }
  ] : [
    { text: "Sit down or lie in a safe position.", icon: <Shield size={14} /> },
    { text: "If bleeding, apply firm pressure with a clean cloth.", icon: <Activity size={14} /> },
    { text: "Do not crowd around if you are assisting others.", icon: <Heart size={14} /> }
  ];

  return (
    <div className={`mobile-container ${isAGMode ? 'ag-container' : ''}`} style={!isAGMode ? { background: 'rgba(239, 68, 68, 0.05)' } : {}}>
      <AnimatePresence>
        {disoriented && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'absolute', inset: 0,
              background: 'var(--primary)',
              filter: 'blur(60px)',
              pointerEvents: 'none',
              zIndex: 50,
            }}
          />
        )}
      </AnimatePresence>

      <div className="scrollable flex flex-col items-center pt-8">
        <FloatingComponent delay={0}>
          <div className={`icon-pill icon-pill-lg pulse mb-6 ${isAGMode ? 'icon-pill-solid-primary' : 'icon-pill-solid-emergency'}`} style={isAGMode ? {boxShadow: '0 0 30px rgba(99,102,241,0.6)', width: 80, height: 80, borderRadius: '50%'} : {width: 80, height: 80, borderRadius: '50%'}}>
            <AlertCircle size={40} />
          </div>
        </FloatingComponent>

        <FloatingComponent delay={0.2}>
          <h1 className={`text-3xl font-bold text-center ${isAGMode ? 'ag-highlight' : 'text-emergency'}`}>
            {isAGMode ? 'Simulation Active' : 'Alert Sent'}
          </h1>
          <p className="text-center text-dim mt-2 px-6">
            {isAGMode ? 'Simulating low-gravity emergency conditions.' : 'Your location and medical profile have been shared.'}
          </p>
        </FloatingComponent>

        <div className="w-full mt-8 space-y-4 relative">
          {isAGMode && (
            <>
              <div className="ag-glow" style={{ top: '10%', left: '10%' }} />
              <div className="ag-glow" style={{ bottom: '10%', right: '10%', background: 'radial-gradient(circle, rgba(236,72,153,0.1) 0%, transparent 70%)' }} />
            </>
          )}

          <FloatingComponent delay={0.4}>
            <div className={`glass-card flex items-center gap-4 ${isAGMode ? 'ag-floating-card' : 'border-emergency'}`}>
              <div className={`icon-pill icon-pill-md ${isAGMode ? 'icon-pill-primary' : 'icon-pill-primary'}`}>
                {status === 'dispatching' ? <Clock className="animate-spin" size={24} /> : <CheckCircle2 size={24} />}
              </div>
              <div className="flex-1">
                <h4 className="font-bold">{status === 'dispatching' ? `Dispatching... (${countdown}s)` : 'Responder En Route'}</h4>
                <p className="text-xs text-dim">Medical Team Beta (West Wing)</p>
              </div>
            </div>
          </FloatingComponent>

          <FloatingComponent delay={0.6}>
            <div className={`glass-card p-6 ${isAGMode ? 'ag-floating-card' : ''}`}>
              <h3 className={`font-bold flex items-center gap-2 mb-4 ${isAGMode ? 'ag-highlight' : ''}`}>
                <Info size={18} className="text-primary" /> 
                {isAGMode ? 'AG-First Aid Protocol' : 'Immediate Steps'}
              </h3>
              <ul className="text-sm space-y-4">
                {instructions.map((ins, i) => (
                  <li key={i} className="flex gap-3 items-start">
                    <span className="icon-pill icon-pill-sm icon-pill-primary text-xs font-bold shrink-0">{i + 1}</span>
                    <span className={isAGMode ? 'text-dim' : ''} style={{ paddingTop: 8 }}>{ins.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FloatingComponent>
        </div>

        <div className="w-full mt-8 flex flex-col gap-3">
          <button className={`btn ${isAGMode ? 'btn-primary' : 'btn-outline'}`} onClick={toggleAGMode}>
             {isAGMode ? 'Disable Simulation' : 'Enable Anti-Gravity Mode'}
          </button>
          <button className="btn btn-outline" style={{ borderColor: 'rgba(239,68,68,0.3)', color: 'var(--emergency)' }} onClick={onCancel}>
            <XCircle size={20} /> Cancel Emergency
          </button>
        </div>
      </div>
    </div>
  );
};

export default SOSActive;
