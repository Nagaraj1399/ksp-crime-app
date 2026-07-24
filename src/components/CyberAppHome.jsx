import React from 'react';
import { Shield, Radio, PhoneCall, Cpu, Activity, Lock, ArrowRight, Zap, AlertTriangle, Database } from 'lucide-react';
import { translations } from '../data/translations';
import './CyberAppHome.css';

const CyberAppHome = ({ language = 'en', onStartChat, onOpenMap, onOpenProfiling }) => {
  const t = translations[language] || translations.en;

  const cyberThreatMetrics = [
    { label: 'Active Cyber Defense Grid', value: 'PROTECTED', status: 'STABLE', icon: <Shield className="text-success" size={20} /> },
    { label: 'Ransomware Shield Status', value: '0 INFECTED', status: 'NEUTRALIZED', icon: <Lock className="text-primary" size={20} /> },
    { label: 'Digital Arrest Scam Alerts', value: '14 INTERCEPTED', status: 'HIGH ALERT', icon: <AlertTriangle className="text-warning" size={20} /> },
    { label: 'Connected KSP Stations', value: '1,100+ ONLINE', status: 'SYNCED', icon: <Database className="text-info" size={20} /> }
  ];

  return (
    <div className="cyber-home-container">
      {/* Hero Welcome Header Card */}
      <div className="cyber-hero-card glass">
        <div className="hero-content">
          <div className="hero-badge">
            <Radio size={14} className="pulse-icon text-danger" />
            <span>GOVERNMENT SCRB CYBER ENTERPRISE APP v4.0</span>
          </div>

          <h1 className="hero-title">{t.welcomeTitle}</h1>
          <p className="hero-subtitle">{t.welcomeSubtitle}</p>

          <div className="hero-actions">
            <button className="btn-hero-primary" onClick={onStartChat}>
              <PhoneCall size={20} />
              <span>{t.startVoiceCallBtn}</span>
            </button>

            <button className="btn-hero-secondary" onClick={onOpenMap}>
              <Activity size={20} />
              <span>Open Geo-Crime Radar Grid</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        <div className="hero-image-box">
          <img 
            src="/assets/cyber_security_shield.jpg" 
            alt="Cyber Security Shield Matrix" 
            className="hero-cyber-img" 
          />
          <div className="hero-img-overlay">
            <div className="scan-line"></div>
            <span className="overlay-badge">AI CYBER MATRIX SECURE</span>
          </div>
        </div>
      </div>

      {/* Cyber Security Image Feature Cards */}
      <div className="cyber-feature-grid">
        {/* Card 1: Cyber Defense Matrix */}
        <div className="feature-card glass" onClick={onStartChat}>
          <div className="feature-img-wrapper">
            <img src="/assets/cyber_security_shield.jpg" alt="Cyber Shield" />
            <div className="card-tag">RANSOMWARE DEFENSE</div>
          </div>
          <div className="feature-card-body">
            <h3>{t.cyberShieldCardTitle}</h3>
            <p>{t.cyberShieldCardSub}</p>
            <div className="card-footer-link">
              <span>Start Gemini AI Voice Investigation</span>
              <ArrowRight size={16} />
            </div>
          </div>
        </div>

        {/* Card 2: Holographic Spatial Radar */}
        <div className="feature-card glass" onClick={onOpenMap}>
          <div className="feature-img-wrapper">
            <img src="/assets/cyber_attack_radar.jpg" alt="Cyber Radar" />
            <div className="card-tag">GIS RADAR GRID</div>
          </div>
          <div className="feature-card-body">
            <h3>{t.cyberRadarCardTitle}</h3>
            <p>{t.cyberRadarCardSub}</p>
            <div className="card-footer-link">
              <span>Inspect 1100+ Station Radar</span>
              <ArrowRight size={16} />
            </div>
          </div>
        </div>
      </div>

      {/* Real-time Cyber Threat Metrics Grid */}
      <div className="cyber-metrics-section">
        <h3 className="section-title">
          <Zap size={18} className="text-warning" />
          <span>Real-time Cyber Security Incident Metrics</span>
        </h3>

        <div className="metrics-grid">
          {cyberThreatMetrics.map((m, idx) => (
            <div key={idx} className="metric-card glass">
              <div className="metric-top">
                <span className="metric-label">{m.label}</span>
                {m.icon}
              </div>
              <h2 className="metric-val">{m.value}</h2>
              <span className="metric-status">{m.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CyberAppHome;
