import React from 'react';
import { TrendingUp, AlertTriangle, ShieldCheck, MapPin, Users } from 'lucide-react';
import './PredictiveAnalytics.css';

const PredictiveAnalytics = () => {
  const hotspots = [
    { district: 'Bengaluru East (Indiranagar)', riskLevel: 'HIGH', crimeType: 'Financial Cyber Fraud', forecastCount: '+24%' },
    { district: 'Bengaluru South (Koramangala)', riskLevel: 'MEDIUM', crimeType: 'Commercial Burglary', forecastCount: '+12%' },
    { district: 'Whitefield Tech Corridor', riskLevel: 'CRITICAL', crimeType: 'Ransomware / Data Theft', forecastCount: '+38%' },
  ];

  const habitualOffenders = [
    { name: 'Ramesh Kumar', alias: 'Cyber Ramesh', riskScore: 87.5, status: 'Active Watchlist' },
    { name: 'Syndicate Alpha Lead', alias: 'Unknown', riskScore: 92.0, status: 'High Recidivism Risk' },
    { name: 'Vijay Anand', alias: 'Viju', riskScore: 64.2, status: 'Moderate Risk' },
  ];

  return (
    <div className="predictive-container">
      <header className="predictive-header glass">
        <div className="title-area">
          <TrendingUp className="text-primary" size={24} />
          <div>
            <h3>Predictive Analytics & Offender Profiling</h3>
            <p className="subtitle">AI-Driven Crime Forecasting & Recidivism Scoring</p>
          </div>
        </div>
      </header>

      <div className="predictive-grid">
        {/* Hotspots Panel */}
        <div className="panel glass">
          <div className="panel-title">
            <MapPin size={20} className="text-primary" />
            <h4>Emerging Crime Hotspots (AI Forecast)</h4>
          </div>
          <div className="panel-list">
            {hotspots.map((h, i) => (
              <div key={i} className="panel-item">
                <div className="item-header">
                  <span className="location">{h.district}</span>
                  <span className={`badge-risk ${h.riskLevel.toLowerCase()}`}>{h.riskLevel}</span>
                </div>
                <div className="item-details">
                  <span>Predominant Type: <strong>{h.crimeType}</strong></span>
                  <span className="trend">Predicted Growth: {h.forecastCount}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Offender Risk Scoring Panel */}
        <div className="panel glass">
          <div className="panel-title">
            <Users size={20} className="text-primary" />
            <h4>Habitual Offender Risk Scoring</h4>
          </div>
          <div className="panel-list">
            {habitualOffenders.map((offender, i) => (
              <div key={i} className="panel-item">
                <div className="item-header">
                  <span className="location">{offender.name} ({offender.alias})</span>
                  <span className="score-tag">{offender.riskScore} / 100</span>
                </div>
                <div className="item-details">
                  <span>Status: <strong>{offender.status}</strong></span>
                  <div className="progress-bar">
                    <div 
                      className="progress-fill" 
                      style={{ width: `${offender.riskScore}%`, background: offender.riskScore > 80 ? '#ef4444' : '#f59e0b' }} 
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PredictiveAnalytics;
