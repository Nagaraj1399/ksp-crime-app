import React from 'react';
import { TrendingUp, BarChart2, PieChart, Clock, MapPin, Activity, Calendar } from 'lucide-react';
import { translations } from '../data/translations';
import './CrimeAnalytics.css';

const CrimeAnalytics = ({ language = 'en' }) => {
  const t = translations[language] || translations.en;
  const isKn = language === 'kn';

  const kpis = [
    {
      label: isKn ? 'ಒಟ್ಟು ದಾಖಲಾದ ಅಪರಾಧಗಳು' : 'Total Recorded Crimes',
      val: '1,248',
      sub: isKn ? '1100+ ಕೆಎಸ್‌ಪಿ ಠಾಣೆಗಳಾದ್ಯಂತ' : 'Across 1100+ KSP Stations',
      icon: <Activity size={20} className="text-primary" />
    },
    {
      label: isKn ? 'ಪ್ರಮುಖ ಹಾಟ್‌ಸ್ಪಾಟ್ ಪ್ರದೇಶ' : 'Primary Hotspot Area',
      val: isKn ? 'ಇಂದಿರಾನಗರ / ಅಣ್ಣಾ ನಗರ' : 'Indiranagar / Anna Nagar',
      sub: isKn ? 'ಪ್ರಾದೇಶಿಕ ಘಟನೆಗಳ 38%' : '38% of regional incidents',
      icon: <MapPin size={20} className="text-danger" />
    },
    {
      label: isKn ? 'ಅಪರಾಧದ ಪ್ರಮುಖ ಸಮಯ' : 'Peak Crime Hours',
      val: isKn ? 'ರಾತ್ರಿ 08:00 – 11:00' : '08:00 PM – 11:00 PM',
      sub: isKn ? '68% ಕಳ್ಳತನ ಮತ್ತು ರಸ್ತೆ ಅಪರಾಧಗಳು' : '68% burglaries & street crimes',
      icon: <Clock size={20} className="text-warning" />
    },
    {
      label: isKn ? 'AI ಪ್ರವೃತ್ತಿ ಮುನ್ಸೂಚನೆ' : 'AI Trend Prediction',
      val: isKn ? '+14.2% ಮುಂದಿನ ತ್ರೈಮಾಸಿಕ' : '+14.2% Next Quarter',
      sub: isKn ? 'ಹೆಚ್ಚಿನ ಸೈಬರ್ ಮತ್ತು ಕಳ್ಳತನ ಸಂಭವನೀಯತೆ' : 'High Cyber & Theft Probability',
      icon: <TrendingUp size={20} className="text-success" />
    }
  ];

  const crimeTypes = [
    { type: isKn ? 'ಆರ್ಥಿಕ ಸೈಬರ್ ವಂಚನೆ ಮತ್ತು ಫಿಶಿಂಗ್' : 'Financial Cyber Fraud & Phishing', percentage: 38, count: 474, color: '#3b82f6' },
    { type: isKn ? 'ಮನೆ ಕಳ್ಳತನ ಮತ್ತು ಕಳವು' : 'Residential Burglary & Theft', percentage: 26, count: 324, color: '#8b5cf6' },
    { type: isKn ? 'ಕಾರ್ಪೊರೇಟ್ ರ್ಯಾನ್ಸಮ್‌ವೇರ್ ದಾಳಿಗಳು' : 'Corporate Ransomware Attacks', percentage: 18, count: 224, color: '#ef4444' },
    { type: isKn ? 'ವಾಹನ ಕಳ್ಳತನ ಮತ್ತು ಅಕ್ರಮ ಸರಕು' : 'Vehicle Lifting & Contraband', percentage: 18, count: 226, color: '#f59e0b' }
  ];

  const monthlyTrends = [
    { month: isKn ? 'ಜನವರಿ' : 'Jan', count: 82 },
    { month: isKn ? 'ಫೆಬ್ರವರಿ' : 'Feb', count: 95 },
    { month: isKn ? 'ಮಾರ್ಚ್' : 'Mar', count: 110 },
    { month: isKn ? 'ಏಪ್ರಿಲ್' : 'Apr', count: 104 },
    { month: isKn ? 'ಮೇ' : 'May', count: 128 },
    { month: isKn ? 'ಜೂನ್' : 'Jun', count: 145 },
    { month: isKn ? 'ಜುಲೈ (ಗರಿಷ್ಠ)' : 'Jul (Peak)', count: 162 }
  ];

  const areaComparison = [
    { area: isKn ? 'ಬೆಂಗಳೂರು ಪೂರ್ವ (ಇಂದಿರಾನಗರ)' : 'Bengaluru East (Indiranagar)', count: 474, share: '38%', level: isKn ? 'ಹಾಟ್‌ಸ್ಪಾಟ್' : 'HOTSPOT' },
    { area: isKn ? 'ಬೆಂಗಳೂರು ದಕ್ಷಿಣ (ಕೋರಮಂಗಲ)' : 'Bengaluru South (Koramangala)', count: 324, share: '26%', level: isKn ? 'ಹೆಚ್ಚಿನ' : 'HIGH' },
    { area: isKn ? 'ವೈಟ್‌ಫೀಲ್ಡ್ ಟೆಕ್ ವಲಯ' : 'Whitefield Tech Corridor', count: 224, share: '18%', level: isKn ? 'ಹೆಚ್ಚಿನ' : 'HIGH' },
    { area: isKn ? 'ಮೈಸೂರು ನಗರ (ದೇವರಾಜ)' : 'Mysuru City (Devaraja)', count: 126, share: '10%', level: isKn ? 'ಮಧ್ಯಮ' : 'MEDIUM' },
    { area: isKn ? 'ಮಂಗಳೂರು ಕರಾವಳಿ ಬಂದರು' : 'Mangaluru Coastal Port', count: 100, share: '8%', level: isKn ? 'ಮಧ್ಯಮ' : 'MEDIUM' }
  ];

  return (
    <div className="analytics-container">
      <header className="analytics-header glass">
        <div className="title-area">
          <TrendingUp className="text-primary" size={24} />
          <div>
            <h3>{t.analyticsTitle}</h3>
            <p className="subtitle">{t.analyticsSubtitle}</p>
          </div>
        </div>
      </header>

      {/* Top KPI Metrics */}
      <div className="kpi-grid">
        {kpis.map((kpi, idx) => (
          <div key={idx} className="kpi-card glass">
            <div className="kpi-top">
              <span className="kpi-label">{kpi.label}</span>
              {kpi.icon}
            </div>
            <h2 className="kpi-val">{kpi.val}</h2>
            <span className="kpi-sub">{kpi.sub}</span>
          </div>
        ))}
      </div>

      <div className="analytics-main-grid">
        {/* Crime Type Distribution */}
        <div className="analytics-widget glass">
          <div className="widget-header">
            <PieChart size={18} className="text-primary" />
            <h4>{t.crimeTypeDist}</h4>
          </div>
          <div className="widget-body">
            {crimeTypes.map((c, idx) => (
              <div key={idx} className="bar-item">
                <div className="bar-info">
                  <span className="bar-type">{c.type}</span>
                  <span className="bar-count">{c.count} {isKn ? 'ಪ್ರಕರಣಗಳು' : 'cases'} ({c.percentage}%)</span>
                </div>
                <div className="bar-bg">
                  <div className="bar-fill" style={{ width: `${c.percentage}%`, background: c.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Monthly Crime Trend */}
        <div className="analytics-widget glass">
          <div className="widget-header">
            <Calendar size={18} className="text-primary" />
            <h4>{t.monthlyTrend}</h4>
          </div>
          <div className="chart-bars-container">
            {monthlyTrends.map((m, idx) => (
              <div key={idx} className="chart-column">
                <div className="chart-bar-bg">
                  <div className="chart-bar-fill" style={{ height: `${(m.count / 162) * 100}%` }} />
                </div>
                <span className="chart-label">{m.month}</span>
                <span className="chart-val">{m.count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Area-wise Crime Comparison & Hotspots */}
        <div className="analytics-widget glass full-width">
          <div className="widget-header">
            <MapPin size={18} className="text-primary" />
            <h4>{t.areaComparison}</h4>
          </div>
          <div className="area-list">
            {areaComparison.map((a, idx) => (
              <div key={idx} className="area-row glass">
                <div className="area-info">
                  <span className="area-name">{a.area}</span>
                  <span className="area-share">{a.share} {isKn ? 'ಒಟ್ಟು ಘಟನೆಗಳ ಪೈಕಿ' : 'of total incidents'} ({a.count} FIRs)</span>
                </div>
                <span className="badge-hotspot hotspot">{a.level}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CrimeAnalytics;
