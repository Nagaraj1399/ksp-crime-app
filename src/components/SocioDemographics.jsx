import React from 'react';
import { Users, PieChart, BarChart2, Volume2, TrendingUp, ShieldCheck } from 'lucide-react';
import { translations } from '../data/translations';
import './SocioDemographics.css';

const SocioDemographics = ({ language = 'en' }) => {
  const t = translations[language] || translations.en;
  const isKn = language === 'kn';

  const ageDistribution = [
    {
      range: isKn ? '18 - 25 ವರ್ಷ (ಯುವಜನ ಶ್ರೇಣಿ)' : '18 - 25 Yrs (Youth Bracket)',
      percentage: '42%',
      widthVal: '42%',
      primaryCrime: isKn ? 'ಸೈಬರ್ ವಂಚನೆ மற்றும் ಫಿಶಿಂಗ್' : 'Cyber Fraud & Phishing',
      risk: isKn ? 'ಅತಿ ಹೆಚ್ಚಿನ ಅಪಾಯ' : 'High Risk',
      color: '#ef4444'
    },
    {
      range: isKn ? '26 - 35 ವರ್ಷ (ಐಟಿ ವೃತ್ತಿಪರ ಶ್ರೇಣಿ)' : '26 - 35 Yrs (IT Tech Bracket)',
      percentage: '33%',
      widthVal: '33%',
      primaryCrime: isKn ? 'ಕಾರ್ಪೊರೇಟ್ ರ್ಯಾನ್ಸಮ್‌ವೇರ್ / ಕ್ರಿಪ್ಟೋ' : 'Corporate Ransomware / Crypto',
      risk: isKn ? 'ಗಂಭೀರ ಅಪಾಯ' : 'Critical Risk',
      color: '#f59e0b'
    },
    {
      range: isKn ? '36 - 50 ವರ್ಷ (ವ್ಯಾಪಾರಿ ಶ್ರೇಣಿ)' : '36 - 50 Yrs (Business Bracket)',
      percentage: '18%',
      widthVal: '18%',
      primaryCrime: isKn ? 'ಹಣಕಾಸು ಸುಲಿಗೆ ಮತ್ತು ಆಸ್ತಿ ಕಳ್ಳತನ' : 'Financial Extortion & Property Theft',
      risk: isKn ? 'ಮಧ್ಯಮ ಅಪಾಯ' : 'Medium Risk',
      color: '#3b82f6'
    },
    {
      range: isKn ? '50+ ವರ್ಷ (ಹಿರಿಯ ನಾಗರಿಕರ ಶ್ರೇಣಿ)' : '50+ Yrs (Senior Citizen Bracket)',
      percentage: '7%',
      widthVal: '7%',
      primaryCrime: isKn ? 'ಗುರುತಿನ ಕಳ್ಳತನ ಮತ್ತು ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್ ಬಲಿಪಶುಗಳು' : 'Identity Theft & Digital Arrest Victims',
      risk: isKn ? 'ಕಡಿಮೆ ಅಪಾಯ' : 'Low Risk',
      color: '#10b981'
    }
  ];

  const socialIndicators = [
    {
      indicator: isKn ? 'ನಗರೀಕರಣ ದರ ಮತ್ತು ಸೈಬರ್ ಅಪರಾಧ' : 'Urbanization Rate vs Cyber Crime Density',
      correlation: '+0.84 High Correlation',
      impact: isKn ? 'ತಂತ್ರಜ್ಞಾನ ಕೇಂದ್ರ ವಲಯಗಳಲ್ಲಿ (ಬೆಂಗಳೂರು, ಮೈಸೂರು) ಹೆಚ್ಚಿನ ಅಪಾಯ' : 'High risk in tech hub zones (Bengaluru, Mysuru)',
      meterWidth: '84%',
      color: '#ef4444'
    },
    {
      indicator: isKn ? 'ಆರ್ಥಿಕ ಒತ್ತಡ ಮತ್ತು ನಿರುದ್ಯೋಗ' : 'Economic Stress & Tech Layoff Unemployment',
      correlation: '+0.71 High Correlation',
      impact: isKn ? 'ಆಸ್ತಿ ಕಳ್ಳತನ ಹಾಗೂ ಎಟಿಎಂ ಸ್ಕಿಮ್ಮಿಂಗ್‌ಗೆ ನೆರವು' : 'Correlates directly with ATM skimmer devices',
      meterWidth: '71%',
      color: '#f59e0b'
    },
    {
      indicator: isKn ? 'ಶೈಕ್ಷಣಿಕ ಅರ್ಹತೆ ಮತ್ತು ಡಿಜಿಟಲ್ ಸಾಕ್ಷರತೆ' : 'Digital Literacy & Cyber Awareness Score',
      correlation: '-0.62 Inverse Protection',
      impact: isKn ? 'ಹೆಚ್ಚಿನ ಡಿಜಿಟಲ್ ಸಾಕ್ಷರತೆಯು ವಂಚನೆ ಬಲಿಪಶು ದರವನ್ನು 62% ಕಡಿಮೆ ಮಾಡುತ್ತದೆ' : 'Higher digital literacy lowers victim rate by 62%',
      meterWidth: '62%',
      color: '#10b981'
    }
  ];

  const speakDemographicsAnalysis = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const text = isKn
        ? `ಸಾಮಾಜಿಕ-ಜನಸಂಖ್ಯಾ ಅಪರಾಧ ವರದಿ: 42% ಸೈಬರ್ ಅಪರಾಧಿಗಳು 18 ರಿಂದ 25 ವರ್ಷ ವಯಸ್ಸಿನ ಯುವಕರಾಗಿದ್ದಾರೆ. ಬೆಂಗಳೂರಿನ ನಗರೀಕರಣವು ಸೈಬರ್ ಅಪರಾಧಗಳೊಂದಿಗೆ +0.84 ಹೆಚ್ಚಿನ ಸಂಪರ್ಕ ಹೊಂದಿದೆ. ಡಿಜಿಟಲ್ ಸಾಕ್ಷರತೆಯು ಬಲಿಪಶು ದರವನ್ನು 62% ಕಡಿಮೆ ಮಾಡುತ್ತದೆ.`
        : `Gemini Demographic Intelligence Analysis Report: 42% of cyber crime offenders belong to the 18 to 25 youth age bracket. High urbanization in tech hubs like Bengaluru shows a +0.84 strong positive correlation with cyber fraud. Increasing digital literacy reduces victim rates by 62%.`;

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = isKn ? 'kn-IN' : 'en-US';
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="demographics-container">
      <header className="demographics-header glass">
        <div className="title-area">
          <Users className="text-primary" size={24} />
          <div>
            <h3>{t.demoTitle}</h3>
            <p className="subtitle">{t.demoSubtitle}</p>
          </div>
        </div>

        <button className="btn-speech-mini" onClick={speakDemographicsAnalysis}>
          <Volume2 size={16} />
          <span>Speak Gemini AI Analysis</span>
        </button>
      </header>

      <div className="demographics-grid">
        {/* Card 1: Age Distribution Chart & Visual Progress Lines */}
        <div className="demo-card glass">
          <div className="card-header">
            <PieChart size={20} className="text-primary" />
            <h4>{t.offenderAgeTitle} (Visual Age Spread Chart)</h4>
          </div>
          <div className="demo-list">
            {ageDistribution.map((item, idx) => (
              <div key={idx} className="demo-item">
                <div className="item-main">
                  <span className="age-group">{item.range}</span>
                  <span className="percent" style={{ color: item.color }}>{item.percentage}</span>
                </div>

                {/* Visual Bar Chart Line */}
                <div className="chart-bar-bg">
                  <div className="chart-bar-fill" style={{ width: item.widthVal, backgroundColor: item.color }}></div>
                </div>

                <div className="item-sub">
                  <span>{t.predominantActivity} <strong>{item.primaryCrime}</strong></span>
                  <span className="risk-tag" style={{ backgroundColor: `${item.color}22`, color: item.color, border: `1px solid ${item.color}` }}>
                    {item.risk}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Card 2: Sociological Risk Factors & Correlation Meters */}
        <div className="demo-card glass">
          <div className="card-header">
            <BarChart2 size={20} className="text-primary" />
            <h4>{t.sociologicalRiskTitle} (Correlation Metrics)</h4>
          </div>
          <div className="demo-list">
            {socialIndicators.map((item, idx) => (
              <div key={idx} className="demo-item">
                <div className="item-main">
                  <span className="indicator-title">{item.indicator}</span>
                  <span className="correlation-val" style={{ color: item.color }}>{item.correlation}</span>
                </div>

                {/* Meter Bar */}
                <div className="chart-bar-bg">
                  <div className="chart-bar-fill" style={{ width: item.meterWidth, backgroundColor: item.color }}></div>
                </div>

                <div className="item-sub">
                  <span>{t.socioImpact} {item.impact}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SocioDemographics;
