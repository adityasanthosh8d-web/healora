import { motion } from 'framer-motion';
import { Heart, ChevronRight, Shield, Activity } from 'lucide-react';

const SplashScreen = ({ onNext }) => (
  <div className="mobile-container" style={{
    background: 'radial-gradient(ellipse at 30% 20%, rgba(99,102,241,0.18) 0%, transparent 60%), radial-gradient(ellipse at 70% 80%, rgba(236,72,153,0.1) 0%, transparent 60%), #0f172a',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  }}>
    {/* Background glow orbs */}
    <div style={{
      position: 'absolute', width: 300, height: 300,
      borderRadius: '50%', top: '10%', left: '50%',
      transform: 'translateX(-50%)',
      background: 'radial-gradient(circle, rgba(99,102,241,0.1) 0%, transparent 70%)',
      filter: 'blur(40px)', pointerEvents: 'none'
    }} />

    <div className="flex flex-col items-center text-center p-8">
      {/* Logo */}
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 18 }}
        style={{
          marginBottom: 28,
          padding: 28,
          background: 'rgba(99,102,241,0.1)',
          borderRadius: 36,
          border: '1px solid rgba(99,102,241,0.25)',
          boxShadow: '0 0 40px rgba(99,102,241,0.2)',
          position: 'relative',
        }}
      >
        <Heart size={68} style={{ color: '#6366f1', filter: 'drop-shadow(0 0 12px rgba(99,102,241,0.6))' }} />
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          style={{
            position: 'absolute', inset: -12,
            borderRadius: '50%',
            border: '1px dashed rgba(99,102,241,0.2)',
          }}
        />
      </motion.div>

      {/* Brand name */}
      <motion.div
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.25 }}
      >
        <h1 style={{ fontSize: 38, letterSpacing: '-1px', marginBottom: 6 }}>Heal Desk</h1>
        <p style={{ fontSize: 14, color: '#94a3b8', maxWidth: 220, margin: '0 auto' }}>
          Campus Emergency &amp; Health Management System
        </p>
      </motion.div>

      {/* Feature pills */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="flex gap-2 mt-6"
        style={{ flexWrap: 'wrap', justifyContent: 'center' }}
      >
        {['SOS Alerts', 'First-Aid', 'Dispatch', 'Records'].map((t, i) => (
          <span key={i} style={{
            background: 'rgba(99,102,241,0.1)',
            border: '1px solid rgba(99,102,241,0.2)',
            color: '#818cf8',
            padding: '4px 12px',
            borderRadius: 20,
            fontSize: 12,
            fontWeight: 600,
          }}>{t}</span>
        ))}
      </motion.div>

      {/* CTA */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.55 }}
        style={{ width: '100%', marginTop: 40 }}
      >
        <button className="btn btn-primary" onClick={onNext} id="splash-get-started">
          Get Started <ChevronRight size={18} />
        </button>
        <div className="flex items-center gap-3 mt-4" style={{ justifyContent: 'center' }}>
          <Shield size={14} style={{ color: '#64748b' }} />
          <span style={{ fontSize: 12, color: '#64748b' }}>Secured by Institutional Forensic Module</span>
        </div>
      </motion.div>

      {/* Version tag */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        style={{ fontSize: 11, color: '#334155', marginTop: 24 }}
      >
        v1.0 · Campus Health Network
      </motion.p>
    </div>
  </div>
);

export default SplashScreen;
