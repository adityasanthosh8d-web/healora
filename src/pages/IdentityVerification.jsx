import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Shield, CheckCircle2 } from 'lucide-react';
import ScreenWrapper from '../components/ScreenWrapper';

const IdentityVerification = ({ onVerify, onBack }) => {
  const [scanning, setScanning] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setScanning(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <ScreenWrapper title="Identity Verification" onBack={onBack}>
      <div className="flex flex-col items-center text-center mt-8">
        <div className="scan-frame">
          {scanning ? (
            <>
              <Shield size={64} className="text-primary" style={{ opacity: 0.2 }} />
              <motion.div 
                animate={{ y: ['-100%', '100%'] }}
                transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                className="scan-line"
              />
            </>
          ) : (
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex flex-col items-center gap-2"
            >
              <CheckCircle2 size={56} className="text-success" />
              <span className="text-sm font-bold text-success uppercase tracking-wider">ID Matched</span>
            </motion.div>
          )}
        </div>
        
        <div className="mt-10">
          <h2 className="text-xl font-bold">{scanning ? 'Scanning ID Card...' : 'Verification Complete'}</h2>
          <p className="text-dim mt-3 px-4">
            {scanning 
              ? 'Our forensic module is cross-referencing your biometric data with campus records.' 
              : 'Identity successfully verified via institutional forensic database.'}
          </p>
        </div>

        <button 
          className={`btn w-full mt-10 ${scanning ? 'btn-outline opacity-50 pointer-events-none' : 'btn-success'}`}
          onClick={onVerify}
        >
          {scanning ? 'Verifying...' : 'Continue to Dashboard'}
        </button>
      </div>
    </ScreenWrapper>
  );
};

export default IdentityVerification;
