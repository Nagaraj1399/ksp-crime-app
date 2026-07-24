import React, { useState } from 'react';
import { ShieldAlert, User, Key, History, Volume2 } from 'lucide-react';
import { translations } from '../data/translations';
import './OffenderProfiling.css';

const OffenderProfiling = ({ language = 'en' }) => {
  const t = translations[language] || translations.en;
  const isKn = language === 'kn';

  const suspectProfiles = [
    {
      id: 'SUSP-01',
      name: isKn ? 'ರಮೇಶ್ ಕುಮಾರ್' : 'Ramesh Kumar',
      alias: isKn ? 'ಸೈಬರ್ ರಮೇಶ್' : 'Cyber Ramesh',
      threatLevel: isKn ? 'ಹೆಚ್ಚಿನ ಬೆದರಿಕೆ' : 'HIGH THREAT',
      riskScore: 87.5,
      probableAge: isKn ? '25 – 35 ವರ್ಷಗಳು' : '25 – 35 Years',
      genderPred: isKn ? 'ಪುರುಷ (96% ವಿಶ್ವಾಸಾರ್ಹತೆ)' : 'Male (96% Confidence)',
      occupation: isKn ? 'ಮಾಜಿ ಐಟಿ ಗುತ್ತಿಗೆದಾರ / ಸೈಬರ್ ಸೂತ್ರಧಾರ' : 'Ex-IT Contractor / Cyber Mastermind',
      moPattern: isKn
        ? 'ಎಸ್‌ಎಂಎಸ್ ಫಿಶಿಂಗ್ ಲಿಂಕ್‌ಗಳನ್ನು ಕಳುಹಿಸುವುದು, ಸಿಮ್ ಸ್ವ್ಯಾಪ್ ಮೂಲಕ ಒಟಿಪಿ ರದ್ದುಪಡಿಸುವುದು ಮತ್ತು ಎಸ್‌ಬಿಐ ನಕಲಿ ವೆಬ್‌ಸೈಟ್ ನಡೆಸುವುದು.'
        : 'Sends SMS phishing links claiming bank suspension, breaks OTP verification via SIM swap, operates fake SBI portals.',
      priors: [
        isKn ? 'FIR-2021-0412 (ಹಣ ಸುಲಿಗೆ)' : 'FIR-2021-0412 (Extortion)',
        isKn ? 'FIR-2022-0988 (ಸೈಬರ್ ಕಳ್ಳತನ)' : 'FIR-2022-0988 (Cyber Theft)',
        isKn ? 'FIR-2023-0891 (ಇಂದಿರಾನಗರ ಫಿಶಿಂಗ್ ₹5L)' : 'FIR-2023-0891 (Phishing ₹5L)'
      ],
      similarOffenders: [isKn ? 'ಸುರೇಶ್ ಟೆಕ್ ಗ್ಯಾಂಗ್' : 'Suresh Tech Gang', isKn ? 'ಪ್ರಕಾಶ್ ಶರ್ಮಾ' : 'Prakash Sharma'],
      associateCount: 4
    },
    {
      id: 'SUSP-02',
      name: isKn ? 'ವಿಕ್ರಮ್ "ಸ್ಪೈಡರ್" ಸಿಂಗ್' : 'Vikram "Spider" Singh',
      alias: isKn ? 'ಸ್ಪೈಡರ್ ವಿಕ್ಕಿ' : 'Spider Vikky',
      threatLevel: isKn ? 'ಗಂಭೀರ ಬೆದರಿಕೆ' : 'CRITICAL THREAT',
      riskScore: 92.0,
      probableAge: isKn ? '28 – 34 ವರ್ಷಗಳು' : '28 – 34 Years',
      genderPred: isKn ? 'ಪುರುಷ (98% ವಿಶ್ವಾಸಾರ್ಹತೆ)' : 'Male (98% Confidence)',
      occupation: isKn ? 'ಅಭ್ಯಾಸಬಲ ಮನೆ ಕಳ್ಳ' : 'Habitual House Intruder',
      moPattern: isKn
        ? 'ರಾತ್ರಿ 1:00 ರಿಂದ 4:00 AM ನಡುವೆ ಕಬ್ಬಿಣದ ರಾಡ್‌ ಬಳಸಿ ಬೀಗ ಮುರಿದು ಚಿನ್ನದ ಅಂಗಡಿಗಳು ಮತ್ತು ಮನೆಗಳನ್ನು ಕಳ್ಳತನ ಮಾಡುವುದು.'
        : 'Targets jewelry shops & locked residential houses between 1:00 AM - 4:00 AM using iron crowbars.',
      priors: [
        isKn ? 'FIR-2020-0112 (ಮನೆ ಕಳ್ಳತನ)' : 'FIR-2020-0112 (Burglary)',
        isKn ? 'FIR-2023-0912 (ಕೋರಮಂಗಲ ಕಳವು ₹10L)' : 'FIR-2023-0912 (Koramangala Theft ₹10L)'
      ],
      similarOffenders: [isKn ? 'ನಾಗರಾಜ್ ಡಾನ್ ಗೌಡ' : 'Nagaraj Don Gowda'],
      associateCount: 2
    },
    {
      id: 'SUSP-03',
      name: isKn ? 'ಸಿಂಡಿಕೇಟ್ ಆಲ್ಫಾ ನಾಯಕ' : 'Syndicate Alpha Lead',
      alias: isKn ? 'ಡಾರ್ಕ್‌ವೆಬ್ ಆಪ್ಸ್' : 'DarkWeb Ops Leader',
      threatLevel: isKn ? 'ರಾಷ್ಟ್ರೀಯ ಸೈಬರ್ ಬೆದರಿಕೆ' : 'NATIONAL CYBER THREAT',
      riskScore: 98.4,
      probableAge: isKn ? '30 – 40 ವರ್ಷಗಳು' : '30 – 40 Years',
      genderPred: isKn ? 'ಅನಾಮಧೇಯ ಸೈಬರ್ ಗುಂಪು' : 'Anonymous Syndicate',
      occupation: isKn ? 'ರ್ಯಾನ್ಸಮ್‌ವೇರ್ ಆಪರೇಟರ್' : 'Ransomware Operator / Hacker',
      moPattern: isKn
        ? 'ಕಾರ್ಪೊರೇಟ್ ಸರ್ವರ್‌ಗಳ ಮೇಲೆ ರ್ಯಾನ್ಸಮ್‌ವೇರ್ ದಾಳಿ ಮಾಡಿ ಬಿಟ್‌ಕಾಯಿನ್ ಮುಖಾಂತರ ಕೋಟ್ಯಂತರ ರೂ. ಸುಲಿಗೆ ಮಾಡುವುದು.'
        : 'Infiltrates corporate cloud servers via zero-day exploits, encrypts databases, demands Bitcoin payouts via DarkWeb.',
      priors: [
        isKn ? 'FIR-2023-0945 (ವೈಟ್‌ಫೀಲ್ಡ್ ರ್ಯಾನ್ಸಮ್‌ವೇರ್ ₹2.5Cr)' : 'FIR-2023-0945 (Whitefield Ransomware ₹2.5Cr)'
      ],
      similarOffenders: [isKn ? 'ಸೈಬರ್ ಸಿಂಡಿಕೇಟ್ ಬೀಟಾ' : 'Cyber Syndicate Beta'],
      associateCount: 8
    },
    {
      id: 'SUSP-04',
      name: isKn ? 'ಕೆವಿನ್ ಡಿಸೋಜಾ' : 'Kevin D\'Souza',
      alias: isKn ? 'ಮರೀನ್ ಕೆವಿನ್' : 'Marine Kevin',
      threatLevel: isKn ? 'ಕರಾವಳಿ ಬೆದರಿಕೆ' : 'MARITIME THREAT',
      riskScore: 89.1,
      probableAge: isKn ? '32 – 42 ವರ್ಷಗಳು' : '32 – 42 Years',
      genderPred: isKn ? 'ಪುರುಷ (95% ವಿಶ್ವಾಸಾರ್ಹತೆ)' : 'Male (95% Confidence)',
      occupation: isKn ? 'ಬಂದರು ಸಾಗಣೆ ದಲ್ಲಾಳಿ' : 'Port Logistics Operator',
      moPattern: isKn
        ? 'ಬೋಟ್‌ಗಳ ಮೂಲಕ ಸಮುದ್ರ ಮಾರ್ಗವಾಗಿ ಎಂಡಿಎಮ್‌ಎ ಮಾದಕ ವಸ್ತುಗಳನ್ನು ಮಂಗಳೂರು ಬಂದರಿಗೆ ಅಕ್ರಮವಾಗಿ ತರುವುದು.'
        : 'Smuggles MDMA synthetic narcotics via deep-sea fishing trawlers into Mangaluru maritime zone.',
      priors: [
        isKn ? 'FIR-2024-0155 (ಮಂಗಳೂರು ಮಾದಕವಸ್ತು ₹1.2Cr)' : 'FIR-2024-0155 (Mangaluru Narcotics ₹1.2Cr)'
      ],
      similarOffenders: [isKn ? 'ಕೋಸ್ಟಲ್ ಸಿಂಡಿಕೇಟ್' : 'Coastal Syndicate'],
      associateCount: 5
    },
    {
      id: 'SUSP-05',
      name: isKn ? 'ಪ್ರಕಾಶ್ ಶರ್ಮಾ' : 'Prakash Sharma',
      alias: isKn ? 'ಎಟಿಎಂ ಸ್ಕಿಮ್ಮರ್' : 'ATM Skimmer',
      threatLevel: isKn ? 'ಹೆಚ್ಚಿನ ಬೆದರಿಕೆ' : 'HIGH THREAT',
      riskScore: 84.0,
      probableAge: isKn ? '27 – 36 ವರ್ಷಗಳು' : '27 – 36 Years',
      genderPred: isKn ? 'ಪುರುಷ (94% ವಿಶ್ವಾಸಾರ್ಹತೆ)' : 'Male (94% Confidence)',
      occupation: isKn ? 'ಕಾರ್ಡ್ ಕ್ಲೋನಿಂಗ್ ಎಕ್ಸ್‌ಪರ್ಟ್' : 'Card Cloning Specialist',
      moPattern: isKn
        ? 'ಎಟಿಎಂ ಯಂತ್ರಗಳಲ್ಲಿ ಸ್ಕಿಮ್ಮರ್ ಸಾಧನಗಳನ್ನು ಅಳವಡಿಸಿ ಗ್ರಾಹಕರ ಪಿನ್ ಕೋಡ್ ಕದ್ದು ನಕಲಿ ಕಾರ್ಡ್ ತಯಾರಿಸುವುದು.'
        : 'Installs magnetic skimmers and micro pinhole cameras on bank ATMs to clone debit cards.',
      priors: [
        isKn ? 'FIR-2024-0210 (ಹುಬ್ಬಳ್ಳಿ ಎಟಿಎಂ ಸ್ಕಿಮ್ಮಿಂಗ್ ₹18.5L)' : 'FIR-2024-0210 (Hubballi ATM Skimming ₹18.5L)'
      ],
      similarOffenders: [isKn ? 'ರಮೇಶ್ ಕುಮಾರ್' : 'Ramesh Kumar'],
      associateCount: 3
    }
  ];

  const [selectedSuspect, setSelectedSuspect] = useState(suspectProfiles[0]);

  const speakProfile = (profile) => {
    setSelectedSuspect(profile);

    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const text = isKn
        ? `ಶಂಕಿತ ಆರೋಪಿ ${profile.name}, ಅಲಿಯಾಸ್ ${profile.alias}. ಬೆದರಿಕೆ ಮಟ್ಟ ${profile.threatLevel}, ಅಪಾಯದ ಸ್ಕೋರ್ 100 ರಲ್ಲಿ ${profile.riskScore}. ಕಾರ್ಯಾಚರಣೆ ವಿಧಾನ: ${profile.moPattern}`
        : `Priority Suspect ${profile.name}, Alias ${profile.alias}. Threat Level ${profile.threatLevel}, Recidivism Risk Score ${profile.riskScore} out of 100. Modus Operandi: ${profile.moPattern}`;

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = isKn ? 'kn-IN' : 'en-US';
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="profiling-container">
      <header className="profiling-header glass">
        <div className="title-area">
          <ShieldAlert className="text-primary" size={24} />
          <div>
            <h3>{t.profilingTitle}</h3>
            <p className="subtitle">{t.profilingSubtitle}</p>
          </div>
        </div>
      </header>

      <div className="profiling-layout">
        {/* Suspect Selector List - Touch to Speak */}
        <div className="suspect-selector glass">
          <h4>{t.suspectListTitle} ({suspectProfiles.length} Profiles)</h4>
          <div className="suspect-nav">
            {suspectProfiles.map((s) => (
              <div
                key={s.id}
                className={`suspect-item ${selectedSuspect.id === s.id ? 'active' : ''}`}
                onClick={() => speakProfile(s)}
                title="Touch to Select & Hear Gemini AI Suspect Dossier"
              >
                <div className="suspect-item-top">
                  <span className="s-name">{s.name}</span>
                  <span className="s-score">{s.riskScore} Risk</span>
                </div>
                <span className="s-mo">{s.alias} • {s.threatLevel}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Suspect Detailed Profile Widgets */}
        <div className="profile-details-grid">
          {/* Card 1: Threat & Demographics Prediction */}
          <div className="profile-widget glass">
            <div className="widget-header">
              <User size={18} className="text-primary" />
              <h4>{t.threatDemographics}</h4>
              <button className="btn-speech-mini" onClick={() => speakProfile(selectedSuspect)}>
                <Volume2 size={14} />
                <span>Speak Profile</span>
              </button>
            </div>

            <div className="widget-content">
              <div className="threat-box">
                <span className="threat-label">{t.threatStatusLabel}</span>
                <span className="threat-val">{selectedSuspect.threatLevel}</span>
              </div>

              <div className="demo-rows">
                <div className="d-row">
                  <label>{t.probableAgeLabel}</label>
                  <span>{selectedSuspect.probableAge}</span>
                </div>
                <div className="d-row">
                  <label>{t.genderPredLabel}</label>
                  <span>{selectedSuspect.genderPred}</span>
                </div>
                <div className="d-row">
                  <label>{t.occupationLabel}</label>
                  <span>{selectedSuspect.occupation}</span>
                </div>
                <div className="d-row">
                  <label>{t.riskScoreLabel}</label>
                  <span className="score-num">{selectedSuspect.riskScore} / 100</span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Behavioral Pattern & MO */}
          <div className="profile-widget glass">
            <div className="widget-header">
              <Key size={18} className="text-primary" />
              <h4>{t.behavioralTitle}</h4>
            </div>
            <div className="widget-content">
              <p className="mo-desc">{selectedSuspect.moPattern}</p>

              <div className="similar-box">
                <label>{t.similarOffendersLabel}</label>
                <div className="offender-tags">
                  {selectedSuspect.similarOffenders.map((off, i) => (
                    <span key={i} className="off-tag">{off}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Card 3: Prior Criminal Records */}
          <div className="profile-widget glass full-row">
            <div className="widget-header">
              <History size={18} className="text-primary" />
              <h4>{t.priorRecordsTitle}</h4>
            </div>
            <div className="widget-content">
              <div className="priors-list">
                {selectedSuspect.priors.map((p, i) => (
                  <div key={i} className="prior-item glass">
                    <History size={14} className="text-primary" />
                    <span>{p}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OffenderProfiling;
