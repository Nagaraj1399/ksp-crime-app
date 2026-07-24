import React from 'react';
import { IndianRupee, ArrowRightLeft, ShieldAlert, Volume2 } from 'lucide-react';
import { translations } from '../data/translations';
import './FinancialTrails.css';

const FinancialTrails = ({ language = 'en' }) => {
  const t = translations[language] || translations.en;
  const isKn = language === 'kn';

  const transactions = [
    {
      id: 'TXN-99812',
      sender: isKn ? 'ಸಂತ್ರಸ್ತರು (ಸುರೇಶ್ ಮೆನನ್ - ಎಸ್‌ಬಿಐ 8812)' : 'Victim (Suresh Menon - SBI 8812)',
      receiver: isKn ? 'ಆಕ್ಸಿಸ್ ಬ್ಯಾಂಕ್ ಮ್ಯೂಲ್ ಖಾತೆ: 44102XXXX (ರಮೇಶ್)' : 'Axis Bank Mule Acc: 44102XXXX (Ramesh)',
      amount: '₹5,00,000',
      status: isKn ? 'ಫಿಶಿಂಗ್ ಲಿಂಕ್ ವಂಚನೆ - ಫ್ಲ್ಯಾಗ್ ಮಾಡಲಾಗಿದೆ' : 'Flagged Phishing Scam Link',
      date: '2023-10-14'
    },
    {
      id: 'TXN-99845',
      sender: isKn ? 'ಆಕ್ಸಿಸ್ ಬ್ಯಾಂಕ್ ಖಾತೆ: 44102XXXX' : 'Axis Bank Mule Acc: 44102XXXX',
      receiver: isKn ? 'ಕ್ರಿಪ್ಟೋ ಮಿಕ್ಸರ್ ವಾಲೆಟ್ (0x8F9...2A)' : 'Crypto Mixer Wallet (0x8F9...2A)',
      amount: '₹35,00,000',
      status: isKn ? 'ರ್ಯಾನ್ಸಮ್‌ವೇರ್ ಬಿಟ್‌ಕಾಯಿನ್ ವರ್ಗಾವಣೆ' : 'Ransomware Bitcoin Transfer',
      date: '2023-10-15'
    },
    {
      id: 'TXN-99901',
      sender: isKn ? 'ಎಚ್‌ಡಿಎಫ್‌ಸಿ ಖಾತೆ: 44102XXXX' : 'HDFC Acc: 44102XXXX',
      receiver: isKn ? 'ವಿದೇಶಿ ಶೆಲ್ ಖಾತೆ: 11029XXXX (ದುಬೈ)' : 'Offshore Shell Acc: 11029XXXX (Dubai)',
      amount: '₹1,20,00,000',
      status: isKn ? 'ಸಿಐಡಿ ಸೈಬರ್ ಕೋಶದಿಂದ ಮುಟ್ಟುಗೋಲು' : 'Frozen by CID Cyber Division',
      date: '2023-12-16'
    },
    {
      id: 'TXN-99944',
      sender: isKn ? 'ಕೆನರಾ ಬ್ಯಾಂಕ್ ಎಟಿಎಮ್ #441 (ಹುಬ್ಬಳ್ಳಿ)' : 'Canara Bank ATM #441 (Hubballi)',
      receiver: isKn ? 'ಎಚ್‌ಡಿಎಫ್‌ಸಿ ನಕಲಿ ಖಾತೆ: 88102XXXX (ಪ್ರಕಾಶ್)' : 'HDFC Cash Out Acc: 88102XXXX (Prakash)',
      amount: '₹18,50,000',
      status: isKn ? 'ಎಟಿಎಂ ಸ್ಕಿಮ್ಮಿಂಗ್ ನಗದು ಹಿಂಪಡೆಯುವಿಕೆ' : 'ATM Skimming Cash Withdrawal',
      date: '2024-03-01'
    },
    {
      id: 'TXN-10022',
      sender: isKn ? 'ಐಸಿಐಸಿಐ ಸಂತ್ರಸ್ತರ ಖಾತೆ (ಡಾ. ಕೆ.ವಿ. ರಾವ್)' : 'ICICI Victim Acc (Dr. K.V. Rao)',
      receiver: isKn ? 'ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್ ಮ್ಯೂಲ್ ಖಾತೆ: 77102XXXX' : 'Digital Arrest Mule Acc: 77102XXXX',
      amount: '₹45,00,000',
      status: isKn ? 'ನಕಲಿ ಸಿಬಿಐ ഡിജിಟಲ್ ಅರೆಸ್ಟ್' : 'Fake CBI Digital Arrest Threat',
      date: '2024-05-12'
    },
    {
      id: 'TXN-10089',
      sender: isKn ? 'ಯೆಸ್ ಬ್ಯಾಂಕ್ ಖಾತೆ: 33102XXXX (ಪ್ರಕಾಶ್ ಹೆಗ್ಡೆ)' : 'YES Bank Acc: 33102XXXX (Prakash Hegde)',
      receiver: isKn ? 'ವಿಐಪಿ ವಾಟ್ಸಾಪ್ ಟ್ರೇಡಿಂಗ್ ಆ್ಯಪ್ ಖಾತೆ' : 'Fake Stock Trading Broker Account',
      amount: '₹62,00,000',
      status: isKn ? 'ನಕಲಿ ಶೇರು ಮಾರುಕಟ್ಟೆ ಆ್ಯಪ್ ವಂಚನೆ' : 'Fake Stock Trading App Fraud',
      date: '2024-06-01'
    }
  ];

  const speakTxnList = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const text = isKn
        ? `ಹಣಕಾಸು ಅಪರಾಧಗಳ ವರದಿ: ಒಟ್ಟು 6 ಪ್ರಮುಖ ಸಂದೇಹಾಸ್ಪದ ಬ್ಯಾಂಕ್ ವಹಿವಾಟುಗಳು ಪತ್ತೆಯಾಗಿವೆ. ಎಸ್‌ಬಿಐ, ಆಕ್ಸಿಸ್ ಬ್ಯಾಂಕ್, ಎಚ್‌ಡಿಎಫ್‌ಸಿ, ಐಸಿಐಸಿಐ ಮತ್ತು ಕ್ರಿಪ್ಟೋ ವಾಲೆಟ್‌ಗಳ ಮೂಲಕ ಸೈಬರ್ ವಂಚನೆ ನಡೆದಿದೆ.`
        : `SCRB Financial Crime Report: Identified 6 high-risk suspicious money trails involving SBI, Axis Bank, HDFC, ICICI, YES Bank and Crypto Mixer Wallets totaling over Rupees 2.9 Crores.`;

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = isKn ? 'kn-IN' : 'en-US';
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="financial-container">
      <header className="financial-header glass">
        <div className="title-area">
          <IndianRupee className="text-primary" size={24} />
          <div>
            <h3>{t.finTitle}</h3>
            <p className="subtitle">{t.finSubtitle}</p>
          </div>
        </div>

        <button className="btn-speech-mini" onClick={speakTxnList}>
          <Volume2 size={16} />
          <span>Speak Financial Report</span>
        </button>
      </header>

      <div className="financial-content glass">
        <div className="table-header">
          <h4>{t.suspiciousTxnTitle} ({transactions.length} Flagged Trails)</h4>
        </div>

        <div className="txn-list">
          {transactions.map((tItem) => (
            <div key={tItem.id} className="txn-card glass">
              <div className="txn-top">
                <div className="txn-id-badge">
                  <ArrowRightLeft size={16} className="text-primary" />
                  <span>{tItem.id}</span>
                </div>
                <span className="txn-amount">{tItem.amount}</span>
              </div>

              <div className="txn-flow">
                <div className="flow-box">
                  <label>{t.senderLabel}</label>
                  <span>{tItem.sender}</span>
                </div>
                <div className="flow-arrow">➔</div>
                <div className="flow-box">
                  <label>{t.receiverLabel}</label>
                  <span>{tItem.receiver}</span>
                </div>
              </div>

              <div className="txn-bottom">
                <span className="txn-date">{t.dateLabel} {tItem.date}</span>
                <span className="txn-status">{tItem.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FinancialTrails;
