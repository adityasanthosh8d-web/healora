import { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield } from 'lucide-react';
import ScreenWrapper from '../components/ScreenWrapper';

const AuthForm = ({ role, onAuth, onBack }) => {
  const [isLogin, setIsLogin] = useState(true);
  
  return (
    <ScreenWrapper title={isLogin ? 'Login' : 'Register'} onBack={onBack}>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <div className="mb-8">
          <h1 className="text-2xl font-bold">{role ? role.charAt(0).toUpperCase() + role.slice(1) : 'User'} Access</h1>
          <p className="text-dim">Please enter your institutional credentials.</p>
        </div>

        <input className="input-field" type="text" placeholder="Institutional ID (e.g. ID-10293)" />
        {!isLogin && <input className="input-field" type="text" placeholder="Full Name" />}
        <input className="input-field" type="password" placeholder="Password" />
        
        <button className="btn btn-primary mt-4" onClick={onAuth}>
          {isLogin ? 'Sign In' : 'Create Account'}
        </button>

        <div className="text-center mt-6">
          <button 
            className="text-primary font-medium text-sm"
            onClick={() => setIsLogin(!isLogin)}
            style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}
          >
            {isLogin ? "Don't have an account? Register" : "Already have an account? Login"}
          </button>
        </div>

        <div className="mt-12 p-4 glass-card border-primary flex gap-4">
          <Shield size={24} className="text-primary shrink-0" />
          <div className="text-xs text-dim leading-relaxed">
            <span className="text-white font-bold block mb-1">Forensic Module Active</span>
            Secure identity verification is required for all {role} users to ensure accountability and data privacy.
          </div>
        </div>
      </motion.div>
    </ScreenWrapper>
  );
};

export default AuthForm;
