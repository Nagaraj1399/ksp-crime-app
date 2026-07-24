import { Home, UserPlus, MessageSquare, Network, TrendingUp, Users, ShieldAlert, FileText, IndianRupee, Bell, Shield, Map } from 'lucide-react';
import { translations } from '../data/translations';
import './Sidebar.css';

const Sidebar = ({ activeTab, setActiveTab, language = 'en', userRole = 'investigator' }) => {
  const t = translations[language] || translations.en;

  const menuItems = [
    { id: 'home', label: t.navHome || "Cyber Dashboard", icon: <Home size={20} /> },
    { id: 'complaints', label: t.navComplaints || "Citizen Complaints & FIR", icon: <UserPlus size={20} /> },
    { id: 'chat', label: t.navChat, icon: <MessageSquare size={20} /> },
    { id: 'network', label: t.navNetwork, icon: <Network size={20} /> },
    { id: 'trends', label: t.navTrends, icon: <TrendingUp size={20} /> },
    { id: 'map', label: t.navMap, icon: <Map size={20} /> },
    { id: 'demographics', label: t.navDemographics, icon: <Users size={20} /> },
    { id: 'profiling', label: t.navProfiling, icon: <ShieldAlert size={20} /> },
    { id: 'financial', label: t.navFinancial, icon: <IndianRupee size={20} /> },
    { id: 'forecast', label: t.navForecast, icon: <Bell size={20} /> },
    { id: 'reports', label: t.navReports, icon: <FileText size={20} /> },
  ];

  return (
    <>
      {/* Desktop & Tablet Sidebar Dock */}
      <aside className="sidebar glass">
        <div className="sidebar-logo">
          <div className="logo-badge-icon">
            <Shield size={28} className="logo-icon text-primary" />
          </div>
          <div>
            <h2>SCRB Cyber App</h2>
            <span className="logo-subtext">Dynamic State AI Command</span>
          </div>
        </div>
        
        <nav className="sidebar-nav">
          {menuItems.map(item => (
            <button
              key={item.id}
              className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => setActiveTab(item.id)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
              {activeTab === item.id && <div className="active-indicator"></div>}
            </button>
          ))}
        </nav>
        
        <div className="sidebar-footer">
          <div className="system-status">
            <div className="status-dot"></div>
            <span>{t.systemOnline}</span>
          </div>
        </div>
      </aside>

      {/* Mobile Floating App Bottom Dock Bar */}
      <nav className="mobile-bottom-dock glass">
        {menuItems.map(item => (
          <button
            key={item.id}
            className={`mobile-dock-item ${activeTab === item.id ? 'active' : ''}`}
            onClick={() => setActiveTab(item.id)}
            title={item.label}
          >
            <span className="dock-icon">{item.icon}</span>
            <span className="dock-label">{item.label.split(' ')[0]}</span>
          </button>
        ))}
      </nav>
    </>
  );
};

export default Sidebar;
