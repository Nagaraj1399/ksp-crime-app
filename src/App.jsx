import { useState } from 'react';
import Sidebar from './components/Sidebar';
import CyberAppHome from './components/CyberAppHome';
import CitizenComplaints from './components/CitizenComplaints';
import ChatInterface from './components/ChatInterface';
import NetworkGraph from './components/NetworkGraph';
import CrimeAnalytics from './components/CrimeAnalytics';
import GeoCrimeMap from './components/GeoCrimeMap';
import OffenderProfiling from './components/OffenderProfiling';
import EarlyWarning from './components/EarlyWarning';
import SocioDemographics from './components/SocioDemographics';
import FinancialTrails from './components/FinancialTrails';
import GeneratedReports from './components/GeneratedReports';
import { translations } from './data/translations';
import { Shield, Radio, UserCheck, ChevronDown } from 'lucide-react';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('home'); // Default to Cyber Dashboard Home Screen!
  const [language, setLanguage] = useState('en'); // Strict English ('en') & Kannada ('kn') per Datathon spec
  const [userRole, setUserRole] = useState('investigator'); // Dynamic Role State: 'investigator' | 'sho' | 'forensic' | 'director'

  const t = translations[language] || translations.en;

  const roleTitles = {
    investigator: { name: t.investigator, badge: "Level-4 Biometric Clearance" },
    sho: { name: language === 'kn' ? 'ಠಾಣಾ ನಿರೀಕ್ಷಕರು (SHO)' : 'Station Inspector / SHO', badge: "Level-3 Station Clearance" },
    forensic: { name: language === 'kn' ? 'ಸೈಬರ್ ಫೊರೆನ್ಸಿಕ್ ತಜ್ಞರು' : 'Cyber Forensic Specialist', badge: "Level-3 Crypto Clearance" },
    director: { name: language === 'kn' ? 'ಎಸ್‌ಸಿಆರ್‌ಬಿ ಡೈರೆಕ್ಟರ್ ಜನರಲ್' : 'SCRB Director General', badge: "Level-5 Executive Clearance" }
  };

  const currentRoleInfo = roleTitles[userRole] || roleTitles.investigator;

  return (
    <div className="app-layout">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} language={language} userRole={userRole} />
      
      <main className="main-content">
        {/* Government SCRB Enterprise Ticker & Header */}
        <div className="command-ticker-bar">
          <div className="ticker-badge">
            <Radio size={14} className="pulse-icon text-danger" />
            <span>SCRB DYNAMIC APP</span>
          </div>
          <div className="ticker-text-scroll">
            <span>{t.liveTicker}</span>
          </div>
          <div className="ticker-status-time">
            <span>{currentRoleInfo.badge.toUpperCase()}</span>
          </div>
        </div>

        <header className="top-header glass">
          <div className="header-title">
            <div className="govt-emblem-badge">
              <Shield size={22} className="text-primary" />
            </div>
            <div>
              <h1>{t.appTitle}</h1>
              <span className="badge">{t.badgeVersion}</span>
            </div>
          </div>
          
          <div className="header-controls">
            {/* Dynamic User Role Switcher Dropdown */}
            <div className="role-selector-dropdown glass">
              <UserCheck size={16} className="text-success" />
              <select 
                value={userRole} 
                onChange={(e) => setUserRole(e.target.value)}
                className="role-select-input"
              >
                <option value="investigator">{t.roleInvestigator}</option>
                <option value="sho">{t.roleSho}</option>
                <option value="forensic">{t.roleForensic}</option>
                <option value="director">{t.roleDirector}</option>
              </select>
              <ChevronDown size={14} className="dropdown-arrow" />
            </div>

            {/* Strictly English & Kannada Toggle Buttons per User Spec */}
            <div className="language-selector-group">
              <button 
                className={`lang-toggle ${language === 'en' ? 'active' : ''}`}
                onClick={() => setLanguage('en')}
                title="English"
              >
                English
              </button>
              <button 
                className={`lang-toggle ${language === 'kn' ? 'active' : ''}`}
                onClick={() => setLanguage('kn')}
                title="ಕನ್ನಡ (Kannada)"
              >
                ಕನ್ನಡ
              </button>
            </div>
            
            <div className="user-profile">
              <div className="avatar">SCRB</div>
              <div className="user-info-text">
                <span className="u-name">{currentRoleInfo.name}</span>
                <span className="u-role">{currentRoleInfo.badge}</span>
              </div>
            </div>
          </div>
        </header>

        <div className="content-area" key={`${language}-${activeTab}-${userRole}`}>
          {activeTab === 'home' && (
            <CyberAppHome 
              language={language}
              userRole={userRole}
              onStartChat={() => setActiveTab('chat')}
              onOpenMap={() => setActiveTab('map')}
              onOpenProfiling={() => setActiveTab('profiling')}
            />
          )}
          {activeTab === 'complaints' && <CitizenComplaints language={language} userRole={userRole} />}
          {activeTab === 'chat' && <ChatInterface language={language} userRole={userRole} />}
          {activeTab === 'network' && <NetworkGraph language={language} userRole={userRole} />}
          {activeTab === 'trends' && <CrimeAnalytics language={language} userRole={userRole} />}
          {activeTab === 'map' && <GeoCrimeMap language={language} userRole={userRole} />}
          {activeTab === 'demographics' && <SocioDemographics language={language} userRole={userRole} />}
          {activeTab === 'profiling' && <OffenderProfiling language={language} userRole={userRole} />}
          {activeTab === 'financial' && <FinancialTrails language={language} userRole={userRole} />}
          {activeTab === 'forecast' && <EarlyWarning language={language} userRole={userRole} />}
          {activeTab === 'reports' && <GeneratedReports language={language} userRole={userRole} />}
        </div>
      </main>
    </div>
  );
}

export default App;
