import { BookOpen } from 'lucide-react';
import ScreenWrapper from '../components/ScreenWrapper';
import { useApp } from '../context/AppContext';

const Library = () => {
  const { navigate } = useApp();
  
  return (
    <ScreenWrapper title="First-Aid Library" onBack={() => navigate('student-dash')}>
      <div className="mb-6">
        <input className="input-field" type="text" placeholder="Search first-aid topics..." />
      </div>

      <div className="space-y-3">
        {[
          { title: 'CPR Procedure', cat: 'Emergency', time: '5 min', color: 'text-emergency', badge: 'badge-emergency' },
          { title: 'Choking (Heimlich)', cat: 'Emergency', time: '3 min', color: 'text-emergency', badge: 'badge-emergency' },
          { title: 'Heat Stroke Care', cat: 'Environment', time: '4 min', color: 'text-warning', badge: 'badge-warning' },
          { title: 'Severe Bleeding', cat: 'Trauma', time: '6 min', color: 'text-primary', badge: 'badge-primary' },
          { title: 'Chemical Burns', cat: 'Lab Safety', time: '5 min', color: 'text-info', badge: 'badge-info' }
        ].map((item, i) => (
          <div key={i} className="glass-card interactive p-5 flex items-center justify-between cursor-pointer" style={{ marginBottom: 0 }}>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <span className={`badge ${item.badge}`}>{item.cat}</span>
                <span className="text-xs text-dim font-medium">• {item.time}</span>
              </div>
              <h4 className="font-bold text-lg mb-0">{item.title}</h4>
            </div>
            <div className="icon-pill icon-pill-md" style={{ background: 'rgba(255,255,255,0.05)' }}>
              <BookOpen size={20} className="text-dim" />
            </div>
          </div>
        ))}
      </div>
    </ScreenWrapper>
  );
};

export default Library;
