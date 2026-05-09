import { AnimatePresence, motion } from 'framer-motion';
import { AppProvider, useApp } from './context/AppContext';

// Screens
import SplashScreen from './pages/SplashScreen';
import RoleSelection from './pages/RoleSelection';
import AuthForm from './pages/AuthForm';
import IdentityVerification from './pages/IdentityVerification';
import StudentDashboard from './pages/StudentDashboard';
import Library from './pages/Library';
import ResponderDashboard from './pages/ResponderDashboard';
import StaffDashboard from './pages/StaffDashboard';

// Components
import SOSActive from './components/SOSActive';

const Router = () => {
  const { screen, navigate, role, setRole, isSOS, cancelSOS } = useApp();

  return (
    <AnimatePresence mode="wait">
      {screen === 'splash' && (
        <motion.div key="splash" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <SplashScreen onNext={() => navigate('role')} />
        </motion.div>
      )}

      {screen === 'role' && (
        <motion.div key="role" initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -50, opacity: 0 }}>
          <RoleSelection onSelect={(r) => { setRole(r); navigate('auth'); }} onBack={() => navigate('splash')} />
        </motion.div>
      )}

      {screen === 'auth' && (
        <motion.div key="auth" initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -50, opacity: 0 }}>
          <AuthForm role={role} onAuth={() => navigate('verify')} onBack={() => navigate('role')} />
        </motion.div>
      )}

      {screen === 'verify' && (
        <motion.div key="verify" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
          <IdentityVerification onVerify={() => navigate(role + '-dash')} onBack={() => navigate('auth')} />
        </motion.div>
      )}

      {screen === 'student-dash' && !isSOS && (
        <motion.div key="stu-dash" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <StudentDashboard />
        </motion.div>
      )}

      {isSOS && screen === 'student-dash' && (
        <motion.div key="sos" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
          <SOSActive onCancel={cancelSOS} />
        </motion.div>
      )}

      {screen === 'library' && (
        <motion.div key="library" initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
          <Library />
        </motion.div>
      )}

      {screen === 'medical-dash' && (
        <motion.div key="med-dash" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <ResponderDashboard />
        </motion.div>
      )}

      {screen === 'staff-dash' && (
        <motion.div key="staff-dash" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <StaffDashboard />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default function App() {
  return (
    <AppProvider>
      <div className="w-full min-h-screen flex items-center justify-center p-4 sm:p-0">
        <Router />
      </div>
    </AppProvider>
  );
}
