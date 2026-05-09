import { motion } from 'framer-motion';
import { User, Shield, Stethoscope, ChevronRight, Heart } from 'lucide-react';
import ScreenWrapper from '../components/ScreenWrapper';

const roles = [
  {
    id: 'student',
    icon: <User size={24} />,
    title: 'Student',
    desc: 'SOS Emergency, First-Aid Library & Health Tracking',
    color: 'text-primary',
    pillClass: 'icon-pill icon-pill-md icon-pill-primary',
    accent: 'rgba(99,102,241,0.06)',
    accentBorder: 'rgba(99,102,241,0.18)',
  },
  {
    id: 'staff',
    icon: <Shield size={24} />,
    title: 'Campus Staff',
    desc: 'Incident Reporting, Safety Management & Assistance',
    color: 'text-secondary',
    pillClass: 'icon-pill icon-pill-md icon-pill-secondary',
    accent: 'rgba(236,72,153,0.06)',
    accentBorder: 'rgba(236,72,153,0.18)',
  },
  {
    id: 'medical',
    icon: <Stethoscope size={24} />,
    title: 'Medical Support',
    desc: 'Emergency Response, Dispatch & Case Management',
    color: 'text-success',
    pillClass: 'icon-pill icon-pill-md icon-pill-success',
    accent: 'rgba(16,185,129,0.06)',
    accentBorder: 'rgba(16,185,129,0.18)',
  },
];

const RoleSelection = ({ onSelect, onBack }) => (
  <ScreenWrapper title="Select Role" onBack={onBack}>
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      {/* Header info */}
      <div style={{ marginBottom: 28 }}>
        <div className="flex items-center gap-3 mb-2">
          <Heart size={18} style={{ color: '#6366f1' }} />
          <h1 style={{ fontSize: 22, margin: 0 }}>Who are you?</h1>
        </div>
        <p>Choose your role to access specialised features and tools.</p>
      </div>

      {/* Role cards */}
      <div className="flex flex-col gap-3">
        {roles.map((role, i) => (
          <motion.button
            key={role.id}
            id={`role-${role.id}`}
            initial={{ x: 30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: i * 0.08 }}
            className="glass-card interactive"
            style={{
              width: '100%',
              textAlign: 'left',
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              background: role.accent,
              borderColor: role.accentBorder,
              cursor: 'pointer',
              marginBottom: 0,
            }}
            onClick={() => onSelect(role.id)}
          >
            <div className={role.pillClass}>{role.icon}</div>
            <div style={{ flex: 1 }}>
              <h3 style={{ margin: '0 0 3px 0', fontSize: 16 }}>{role.title}</h3>
              <p style={{ margin: 0, fontSize: 12 }}>{role.desc}</p>
            </div>
            <ChevronRight size={18} style={{ color: '#475569', flexShrink: 0 }} />
          </motion.button>
        ))}
      </div>

      {/* Info note */}
      <div className="glass-card" style={{
        marginTop: 24,
        padding: '14px 18px',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        borderColor: 'rgba(99,102,241,0.15)',
        background: 'rgba(99,102,241,0.04)',
      }}>
        <Shield size={16} style={{ color: '#6366f1', flexShrink: 0 }} />
        <p style={{ margin: 0, fontSize: 12 }}>
          All logins are verified through the campus forensic identity module.
        </p>
      </div>
    </motion.div>
  </ScreenWrapper>
);

export default RoleSelection;
