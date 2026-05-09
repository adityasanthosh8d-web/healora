import { ChevronLeft, LogOut } from 'lucide-react';

const ScreenWrapper = ({ children, title, onBack, showLogout, onLogout }) => (
  <div className="mobile-container">
    <header className="app-header">
      <div className="flex items-center gap-3">
        {onBack && (
          <button className="header-icon-btn" onClick={onBack} aria-label="Back">
            <ChevronLeft size={20} />
          </button>
        )}
        <h2 style={{ margin: 0, fontSize: '17px', fontWeight: 700 }}>{title}</h2>
      </div>
      {showLogout && (
        <button className="header-icon-btn" onClick={onLogout} aria-label="Logout">
          <LogOut size={18} />
        </button>
      )}
    </header>
    <div className="scrollable">{children}</div>
  </div>
);

export default ScreenWrapper;
