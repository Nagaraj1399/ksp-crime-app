import React from 'react';
import { Bell, MapPin, Radio } from 'lucide-react';
import { translations } from '../data/translations';
import './EarlyWarning.css';

const EarlyWarning = ({ language = 'en' }) => {
  const t = translations[language] || translations.en;
  const isKn = language === 'kn';

  const warnings = [
    {
      id: 'ALT-101',
      zone: isKn ? 'ವೈಟ್‌ಫೀಲ್ಡ್ ಟೆಕ್ ವಲಯ' : 'Whitefield Tech Corridor',
      threat: isKn ? 'ಉದಯೋನ್ಮುಖ ರ್ಯಾನ್ಸಮ್‌ವೇರ್ ಗ್ಯಾಂಗ್ ಚಟುವಟಿಕೆ' : 'Emerging Ransomware Gang Activity',
      level: isKn ? 'ಗಂಭೀರ' : 'CRITICAL',
      time: isKn ? '10 ನಿಮಿಷಗಳ ಹಿಂದೆ' : '10 Mins Ago',
      recommendation: isKn ? 'ಕಾರ್ಪೊರೇಟ್ ಐಟಿ ನಿರ್ವಾಹಕರಿಗೆ ಸೈಬರ್ ಸಲಹೆ ನೀಡಿ ಮತ್ತು ಕಣ್ಣಾವಲು ಹೆಚ್ಚಿಸಿ.' : 'Issue cyber advisory to corporate IT admins & deploy monitoring.'
    },
    {
      id: 'ALT-102',
      zone: isKn ? 'ಇಂದಿರಾನಗರ ವಾಣಿಜ್ಯ ವಲಯ' : 'Indiranagar Commercial Belt',
      threat: isKn ? 'ಫಿಶಿಂಗ್ ಎಸ್‌ಎಂಎಸ್ ಕಳುಹಿಸುವಿಕೆ ಹೆಚ್ಚಳ' : 'Surge in Phishing SMS Dispatch',
      level: isKn ? 'ಹೆಚ್ಚಿನ' : 'HIGH',
      time: isKn ? '45 ನಿಮಿಷಗಳ ಹಿಂದೆ' : '45 Mins Ago',
      recommendation: isKn ? 'ಫ್ಲ್ಯಾಗ್ ಮಾಡಲಾದ ಎಸ್‌ಎಂಎಸ್ ಹೆಡರ್‌ಗಳನ್ನು ತಡೆಯಲು ಟೆಲಿಕಾಂ ಪೂರೈಕೆದಾರರನ್ನು ಎಚ್ಚರಿಸಿ.' : 'Alert telecom providers to block flagged SMS headers.'
    },
    {
      id: 'ALT-103',
      zone: isKn ? 'ಕೋರಮಂಗಲ 4 ನೇ ಬ್ಲಾಕ್' : 'Koramangala 4th Block',
      threat: isKn ? 'ರಾತ್ರಿ ಮನೆ ಕಳ್ಳತನದ ಅಪಾಯ ಮಾದರಿ' : 'Night Burglary Risk Pattern',
      level: isKn ? 'ಮಧ್ಯಮ' : 'MEDIUM',
      time: isKn ? '2 ಗಂಟೆಗಳ ಹಿಂದೆ' : '2 Hours Ago',
      recommendation: isKn ? '01:00 ರಿಂದ 04:00 AM ನಡುವೆ ರಾತ್ರಿ ಬೀಟ್ ಗಸ್ತು ಹೆಚ್ಚಿಸಿ.' : 'Increase night beat patrol frequency between 01:00 - 04:00 AM.'
    }
  ];

  return (
    <div className="warning-container">
      <header className="warning-header glass">
        <div className="title-area">
          <Bell className="text-primary" size={24} />
          <div>
            <h3>{t.warningTitle}</h3>
            <p className="subtitle">{t.warningSubtitle}</p>
          </div>
        </div>
      </header>

      <div className="warning-grid">
        <div className="warning-card glass">
          <div className="card-title">
            <Radio size={20} className="text-primary" />
            <h4>{t.hotspotAlertsTitle}</h4>
          </div>

          <div className="alert-list">
            {warnings.map((w) => (
              <div key={w.id} className="alert-item glass">
                <div className="alert-top">
                  <div className="zone-info">
                    <MapPin size={16} className="text-primary" />
                    <span className="zone-name">{w.zone}</span>
                  </div>
                  <span className="alert-level critical">{w.level}</span>
                </div>

                <h5 className="threat-title">{w.threat}</h5>

                <div className="recommendation-box">
                  <label>{t.proactiveMeasureLabel}</label>
                  <p>{w.recommendation}</p>
                </div>

                <div className="alert-bottom">
                  <span className="timestamp">{t.detectedLabel} {w.time}</span>
                  <span className="alert-id">{t.refLabel} {w.id}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EarlyWarning;
