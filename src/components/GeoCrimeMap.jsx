import React, { useState } from 'react';
import { MapPin, ShieldAlert, Radio, Volume2, FileText, Map } from 'lucide-react';
import { translations } from '../data/translations';
import './GeoCrimeMap.css';

const GeoCrimeMap = ({ language = 'en' }) => {
  const t = translations[language] || translations.en;
  const isKn = language === 'kn';

  const districtData = [
    {
      id: 'dist-1',
      name: isKn ? 'ಬೆಂಗಳೂರು ನಗರ (ಪೂರ್ವ ಮತ್ತು ದಕ್ಷಿಣ)' : 'Bengaluru Urban (East & South)',
      coords: '12.9716° N, 77.5946° E',
      firCount: 798,
      riskLevel: isKn ? 'ಅತಿ ಸೂಕ್ಷ್ಮ ಪ್ರದೇಶ' : 'CRITICAL HOTSPOT',
      stations: ['Indiranagar PS', 'Koramangala PS', 'Whitefield Tech PS'],
      predominant: isKn ? 'ಹಣಕಾಸು ಸೈಬರ್ ವಂಚನೆ, ರ್ಯಾನ್ಸಮ್‌ವೇರ್ ಮತ್ತು ಮನೆ ಕಳ್ಳತನ' : 'Financial Cyber Fraud, Ransomware & Burglary',
      heatColor: '#ef4444',
      latPercent: '45%',
      lngPercent: '68%'
    },
    {
      id: 'dist-2',
      name: isKn ? 'ಮೈಸೂರು ನಗರ ಪೊಲೀಸ್ ವಲಯ' : 'Mysuru City Jurisdiction',
      coords: '12.2958° N, 76.6394° E',
      firCount: 126,
      riskLevel: isKn ? 'ಮಧ್ಯಮ ಅಪಾಯದ ವಲಯ' : 'MODERATE RISK',
      stations: ['Devaraja PS', 'Vidyaranyapuram PS'],
      predominant: isKn ? 'ಅಕ್ರಮ ನಾಡಪಿಸ್ತೂಲ್ ಮತ್ತು ರಿಯಲ್ ಎಸ್ಟೇಟ್ ಸುಲಿಗೆ' : 'Illegal Arms & Real Estate Extortion',
      heatColor: '#f59e0b',
      latPercent: '68%',
      lngPercent: '48%'
    },
    {
      id: 'dist-3',
      name: isKn ? 'ಮಂಗಳೂರು ಕರಾವಳಿ ಸಾಗರ ವಲಯ' : 'Mangaluru Coastal Marine Zone',
      coords: '12.9141° N, 74.8560° E',
      firCount: 100,
      riskLevel: isKn ? 'ಕರಾವಳಿ ಹೈ ಅಲರ್ಟ್' : 'HIGH MARITIME ALERT',
      stations: ['Coastal Marine PS', 'Panambur Port Outpost'],
      predominant: isKn ? 'ಎಂಡಿಎಮ್‌ಎ ಮಾದಕ ವಸ್ತುಗಳು ಮತ್ತು ಅಕ್ರಮ ಸರಕು ಸಾಗಣೆ' : 'Narcotics (MDMA) & Marine Contraband',
      heatColor: '#3b82f6',
      latPercent: '72%',
      lngPercent: '22%'
    },
    {
      id: 'dist-4',
      name: isKn ? 'ಹುಬ್ಬಳ್ಳಿ-ಧಾರವಾಡ ಅವಳಿ ನಗರಗಳು' : 'Hubballi-Dharwad Twin Cities',
      coords: '15.3647° N, 75.1240° E',
      firCount: 114,
      riskLevel: isKn ? 'ಎಟಿಎಂ ಎಚ್ಚರಿಕೆ ವಲಯ' : 'HIGH ALERT',
      stations: ['Hubballi Central PS', 'Suburban Outpost'],
      predominant: isKn ? 'ಎಟಿಎಂ ಸ್ಕಿಮ್ಮಿಂಗ್ ಮತ್ತು ಕಾರ್ಡ್ ಕ್ಲೋನಿಂಗ್ ಗ್ಯಾಂಗ್' : 'ATM Skimming & Card Cloning Gangs',
      heatColor: '#8b5cf6',
      latPercent: '32%',
      lngPercent: '38%'
    },
    {
      id: 'dist-5',
      name: isKn ? 'ಬೆಳಗಾವಿ ಗಡಿ ವಲಯ' : 'Belagavi Border Sector',
      coords: '15.8497° N, 74.4977° E',
      firCount: 88,
      riskLevel: isKn ? 'ಗಡಿ ಚೆಕ್‌ಪೋಸ್ಟ್ ಕಣ್ಣಾವಲು' : 'BORDER CHECKPOST WATCH',
      stations: ['Belagavi Checkpost Outpost'],
      predominant: isKn ? 'ಅಕ್ರಮ ಮದ್ಯ ಸಾಗಣೆ ಮತ್ತು ತೆರಿಗೆ ವಂಚನೆ' : 'Inter-State Liquor & Excise Tax Smuggling',
      heatColor: '#10b981',
      latPercent: '18%',
      lngPercent: '28%'
    },
    {
      id: 'dist-6',
      name: isKn ? 'ಕಲಬುರಗಿ ಕಂದಾಯ ವಲಯ' : 'Kalaburagi Revenue Circle',
      coords: '17.3297° N, 76.8343° E',
      firCount: 65,
      riskLevel: isKn ? 'ವಿಶೇಷ ತನಿಖಾ ವಲಯ' : 'SPECIAL INVESTIGATION',
      stations: ['Kalaburagi Town PS'],
      predominant: isKn ? 'ನಕಲಿ ಛಾಪಾ ಕಾಗದ ಮತ್ತು ಭೂ ಖಾತೆ ವಂಚನೆ' : 'Land Deed Forgery & Stamp Paper Fraud',
      heatColor: '#ec4899',
      latPercent: '15%',
      lngPercent: '78%'
    }
  ];

  const [selectedDistrict, setSelectedDistrict] = useState(districtData[0]);

  const speakDistrictIntelligence = (dist) => {
    setSelectedDistrict(dist);

    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const text = isKn
        ? `ರಾಡಾರ್ ವರದಿ: ${dist.name}. ಆಕ್ಷೇಪಾರ್ಹ ಪ್ರದೇಶ: ${dist.riskLevel}. ಒಟ್ಟು ಎಫ್‌ಐಆರ್‌ಗಳು ${dist.firCount}. ಪ್ರಮುಖ ಅಪರಾಧ ಪ್ರಕಾರ: ${dist.predominant}`
        : `Gemini Spatial Radar Report: ${dist.name}. Risk Level: ${dist.riskLevel}. Active FIR Count: ${dist.firCount}. Primary Threat: ${dist.predominant}. Connected Stations: ${dist.stations.join(', ')}`;

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = isKn ? 'kn-IN' : 'en-US';
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="geomap-container">
      <header className="geomap-header glass">
        <div className="title-area">
          <Map className="text-primary" size={24} />
          <div>
            <h3>{t.mapTitle}</h3>
            <p className="subtitle">{t.mapSubtitle}</p>
          </div>
        </div>

        <div className="radar-status-badge">
          <Radio size={16} className="radar-pulse-icon" />
          <span>{t.liveRadarStatus}</span>
        </div>
      </header>

      <div className="geomap-body">
        {/* Radar GIS Canvas */}
        <div className="gis-canvas glass">
          {/* Radar Sweep Effect Overlay */}
          <div className="radar-sweep-container">
            <div className="radar-sweep-line"></div>
            <div className="radar-concentric circle-1"></div>
            <div className="radar-concentric circle-2"></div>
            <div className="radar-concentric circle-3"></div>
            <div className="radar-grid-lines"></div>
          </div>

          <div className="canvas-header-info">
            <span>KARNATAKA GIS CRIME GRID // SECURE SAT-FEED v4</span>
            <span>LAT: 12.9716° N | LNG: 77.5946° E</span>
          </div>

          {/* District Pins */}
          {districtData.map((dist) => (
            <div
              key={dist.id}
              className={`map-pin-point ${selectedDistrict.id === dist.id ? 'active' : ''}`}
              style={{ top: dist.latPercent, left: dist.lngPercent }}
              onClick={() => speakDistrictIntelligence(dist)}
              title="Touch Pin to Hear Gemini AI Spatial Report"
            >
              <div className="pin-pulse" style={{ backgroundColor: dist.heatColor }}></div>
              <div className="pin-icon" style={{ borderColor: dist.heatColor }}>
                <MapPin size={16} style={{ color: dist.heatColor }} />
              </div>
              <span className="pin-label">{dist.name.split(' ')[0]}</span>
            </div>
          ))}
        </div>

        {/* District Detail Inspector Sidebar */}
        <div className="gis-inspector glass">
          <div className="inspector-top">
            <ShieldAlert size={20} className="text-danger" />
            <h4>Station & District Intelligence</h4>
            <button className="btn-speech-mini" onClick={() => speakDistrictIntelligence(selectedDistrict)}>
              <Volume2 size={14} />
              <span>Listen</span>
            </button>
          </div>

          <div className="inspector-details">
            <div className="inspector-card glass">
              <span className="dist-title">{selectedDistrict.name}</span>
              <span className="dist-coords">{selectedDistrict.coords}</span>
              <div className="badge-risk-live" style={{ backgroundColor: `${selectedDistrict.heatColor}22`, color: selectedDistrict.heatColor, border: `1px solid ${selectedDistrict.heatColor}` }}>
                {selectedDistrict.riskLevel}
              </div>
            </div>

            <div className="stat-box">
              <label>Recorded Active FIRs:</label>
              <span className="stat-val">{selectedDistrict.firCount} FIR Cases</span>
            </div>

            <div className="stat-box">
              <label>Primary Crime Type:</label>
              <span className="stat-desc">{selectedDistrict.predominant}</span>
            </div>

            <div className="stat-box">
              <label>Connected Police Stations:</label>
              <div className="station-tags">
                {selectedDistrict.stations.map((st, i) => (
                  <span key={i} className="st-tag">{st}</span>
                ))}
              </div>
            </div>

            <div className="evidence-preview-card glass">
              <div className="preview-header">
                <FileText size={16} className="text-primary" />
                <span>Crime Scene & Digital Evidence</span>
              </div>
              <div className="preview-box">
                <div className="evidence-thumb-placeholder">
                  <span>📷 Encrypted Case Photo #KSP-{selectedDistrict.id}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GeoCrimeMap;
