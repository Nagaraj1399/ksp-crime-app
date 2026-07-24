import React, { useState } from 'react';
import { Smartphone, ShieldAlert, CreditCard, Lock, AlertTriangle, Send, CheckCircle2, FileText, User, Search, Filter, Volume2, ArrowRight } from 'lucide-react';
import { translations } from '../data/translations';
import jsPDF from 'jspdf';
import './CitizenComplaints.css';

const CitizenComplaints = ({ language = 'en', userRole = 'investigator' }) => {
  const t = translations[language] || translations.en;
  const isKn = language === 'kn';

  const [activeTab, setActiveTab] = useState('citizen'); // 'citizen' (Public Register) | 'police' (Police Vault)

  // Complaint Form State
  const [complainantName, setComplainantName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [incidentCategory, setIncidentCategory] = useState('mobile'); // 'mobile' | 'financial' | 'phishing' | 'social'
  const [incidentDate, setIncidentDate] = useState('');
  const [policeStation, setPoliceStation] = useState('Indiranagar PS (Bengaluru East)');
  const [lossAmount, setLossAmount] = useState('');
  const [imeiOrBankRef, setImeiOrBankRef] = useState('');
  const [description, setDescription] = useState('');

  // Submitted Complaints List (Initial mock + dynamic new submissions!)
  const [complaintList, setComplaintList] = useState([
    {
      id: 'COMP-2024-8801',
      name: isKn ? 'ಸುರೇಶ್ ಕುಮಾರ್' : 'Suresh Kumar',
      mobile: '98450XXXXX',
      category: 'mobile',
      categoryLabel: isKn ? '📱 ಕಳೆದುಹೋದ/ಕಳುವಾದ ಮೊಬೈಲ್ (IMEI)' : '📱 Stolen Mobile Phone',
      date: '2024-07-20',
      station: 'Indiranagar PS (Bengaluru East)',
      amount: '₹35,000',
      refDetail: 'IMEI: 864201049912834',
      desc: isKn ? 'ಇಂದಿರಾನಗರ ಮೆಟ್ರೋ ಬಳಿ ಸ್ಯಾಮ್‌ಸಂಗ್ 5G ಮೊಬೈಲ್ ಕಳವಾಗಿದೆ.' : 'Samsung 5G Smartphone stolen near Indiranagar Metro Station.',
      status: isKn ? 'ಪರಿಶೀಲನೆಯಲ್ಲಿದೆ' : 'Pending Review',
      firConverted: false
    },
    {
      id: 'COMP-2024-8802',
      name: isKn ? 'ಅನಿತಾ ರಾವ್' : 'Anitha Rao',
      mobile: '97411XXXXX',
      category: 'financial',
      categoryLabel: isKn ? '💳 ಹಣಕಾಸು ಸೈಬರ್ ವಂಚನೆ (1930)' : '💳 Financial Cyber Fraud',
      date: '2024-07-22',
      station: 'Whitefield Cyber Cell PS',
      amount: '₹1,50,000',
      refDetail: 'Bank Ref: SBI-TXN-99812',
      desc: isKn ? 'ಎಸ್‌ಬಿಐ ಕೆವೈಸಿ ನವೀಕರಣ ಎಸ್‌ಎಂಎಸ್ ಲಿಂಕ್ ಮೂಲಕ 1.5 ಲಕ್ಷ ವಂಚನೆ.' : 'Lost Rs 1.5 Lakhs via fake SBI KYC update SMS link.',
      status: isKn ? 'ತನಿಖೆಯಲ್ಲಿದೆ' : 'Under Investigation',
      firConverted: true,
      firId: 'FIR-2024-0511'
    },
    {
      id: 'COMP-2024-8803',
      name: isKn ? 'ಡಾ. ಎಂ.ವಿ. ಪ್ರಸಾದ್' : 'Dr. M.V. Prasad',
      mobile: '99002XXXXX',
      category: 'phishing',
      categoryLabel: isKn ? '🚨 ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್ / ಫಿಶಿಂಗ್ ಕರೆ' : '🚨 Digital Arrest Scam Call',
      date: '2024-07-23',
      station: 'Koramangala PS (Bengaluru South)',
      amount: '₹4,00,000',
      refDetail: 'WhatsApp Video Call #+91 99120XXXX',
      desc: isKn ? 'ಟ್ರಾಯ್ ಮತ್ತು ಸಿಬಿಐ ಅಧಿಕಾರಿಗಳೆಂದು ನಟಿಸಿ ಬೆದರಿಕೆ ಹಾಕಿ ಹಣ ವಸೂಲಿ.' : 'Threatened with fake TRAI parcel packet & impersonated CBI officers.',
      status: isKn ? 'ಎಫ್‌ಐಆರ್ ದಾಖಲಾಗಿದೆ' : 'FIR Registered',
      firConverted: true,
      firId: 'FIR-2024-0518'
    }
  ]);

  const [submittedReceipt, setSubmittedReceipt] = useState(null);

  const categories = [
    { id: 'mobile', label: isKn ? '📱 ಕಳೆದುಹೋದ ಮೊಬೈಲ್ (CEIR)' : '📱 Stolen / Lost Mobile (IMEI Block)', icon: <Smartphone size={20} /> },
    { id: 'financial', label: isKn ? '💳 ಹಣಕಾಸು ಸೈಬರ್ ವಂಚನೆ (1930)' : '💳 Bank & Cyber Financial Fraud', icon: <CreditCard size={20} /> },
    { id: 'phishing', label: isKn ? '🚨 ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್ / ಫಿಶಿಂಗ್' : '🚨 Digital Arrest & Phishing Call', icon: <AlertTriangle size={20} /> },
    { id: 'social', label: isKn ? '🔒 ಸೋಶಿಯಲ್ ಮೀಡಿಯಾ ಹ್ಯಾಕಿಂಗ್' : '🔒 Social Media Hack / Identity Theft', icon: <Lock size={20} /> }
  ];

  const handleCitizenSubmit = (e) => {
    e.preventDefault();
    if (!complainantName || !mobileNumber || !description) {
      alert(isKn ? 'ದಯವಿಟ್ಟು ಕಡ್ಡಾಯ ವಿವರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ.' : 'Please fill in all mandatory fields.');
      return;
    }

    const newCompId = `COMP-2024-${Math.floor(1000 + Math.random() * 9000)}`;
    const catObj = categories.find(c => c.id === incidentCategory);

    const newComplaint = {
      id: newCompId,
      name: complainantName,
      mobile: mobileNumber,
      category: incidentCategory,
      categoryLabel: catObj ? catObj.label : incidentCategory,
      date: incidentDate || new Date().toISOString().split('T')[0],
      station: policeStation,
      amount: lossAmount ? `₹${lossAmount}` : 'N/A',
      refDetail: imeiOrBankRef ? `Ref/IMEI: ${imeiOrBankRef}` : 'N/A',
      desc: description,
      status: isKn ? 'ಪರಿಶೀಲನೆಯಲ್ಲಿದೆ' : 'Pending Police Review',
      firConverted: false
    };

    setComplaintList([newComplaint, ...complaintList]);
    setSubmittedReceipt(newComplaint);

    // Speak Confirmation
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const speechMsg = isKn
        ? `ಧನ್ಯವಾದಗಳು ${complainantName}. ನಿಮ್ಮ ಸೈಬರ್ ದೂರು ಯಶಸ್ವಿಯಾಗಿ ನೋಂದಾಯಿಸಲ್ಪಟ್ಟಿದೆ. ದೂರು ಸಂಖ್ಯೆ: ${newCompId}. ಕರ್ನಾಟಕ ಪೋಲಿಸ್ ಸೂಕ್ತ ಕ್ರಮ ಕೈಗೊಳ್ಳಲಿದೆ.`
        : `Thank you ${complainantName}. Your Cyber Crime Complaint has been registered successfully. Acknowledgment Ref: ${newCompId}. Karnataka State Police is reviewing your case.`;

      const utterance = new SpeechSynthesisUtterance(speechMsg);
      utterance.lang = isKn ? 'kn-IN' : 'en-US';
      window.speechSynthesis.speak(utterance);
    }
  };

  const convertToFir = (complaint) => {
    const generatedFirId = `FIR-2024-0${Math.floor(500 + Math.random() * 400)}`;
    const updatedList = complaintList.map(c => {
      if (c.id === complaint.id) {
        return {
          ...c,
          firConverted: true,
          firId: generatedFirId,
          status: isKn ? 'ಎಫ್‌ಐಆರ್ ದಾಖಲಾಗಿದೆ' : 'FIR Registered & Investigation Active'
        };
      }
      return c;
    });
    setComplaintList(updatedList);

    // Speak FIR Confirmation
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const text = isKn
        ? `ಪೋಲಿಸ್ ಆದೇಶ: ದೂರು ಸಂಖ್ಯೆ ${complaint.id} ಅನ್ನು ಅಧಿಕೃತ FIR ಸಂಖ್ಯೆ ${generatedFirId} ಗೆ ಯಶಸ್ವಿಯಾಗಿ ಪರಿವರ್ತಿಸಲಾಗಿದೆ.`
        : `Police Order: Complaint ${complaint.id} has been converted into Official Police FIR Number ${generatedFirId}.`;

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = isKn ? 'kn-IN' : 'en-US';
      window.speechSynthesis.speak(utterance);
    }
  };

  const downloadReceiptPdf = (receipt) => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text('KARNATAKA STATE POLICE - CYBER CRIME COMPLAINT ACKNOWLEDGMENT', 15, 20);
    doc.setFontSize(12);
    doc.text(`Acknowledgment Ref: ${receipt.id}`, 15, 35);
    doc.text(`Complainant Name: ${receipt.name}`, 15, 45);
    doc.text(`Contact Mobile: ${receipt.mobile}`, 15, 55);
    doc.text(`Incident Category: ${receipt.categoryLabel}`, 15, 65);
    doc.text(`Jurisdiction PS: ${receipt.station}`, 15, 75);
    doc.text(`Financial Loss / Value: ${receipt.amount}`, 15, 85);
    doc.text(`IMEI / Bank Ref: ${receipt.refDetail}`, 15, 95);
    doc.text(`Incident Date: ${receipt.date}`, 15, 105);
    doc.text(`Status: ${receipt.status}`, 15, 115);
    doc.text('Summary / Description:', 15, 125);
    const splitDesc = doc.splitTextToSize(receipt.desc, 170);
    doc.text(splitDesc, 15, 135);
    doc.save(`${receipt.id}_Acknowledgment_Receipt.pdf`);
  };

  return (
    <div className="citizen-complaints-container">
      {/* Top Header Mode Toggle */}
      <header className="complaints-header glass">
        <div className="title-area">
          <ShieldAlert className="text-primary" size={24} />
          <div>
            <h3>{isKn ? 'ಸೈಬರ್ ದೂರು ನೋಂದಣಿ & ಪೋಲಿಸ್ ಎಫ್‌ಐಆರ್ ಕೇಂದ್ರ' : 'Citizen Cyber Complaint & Police FIR Portal'}</h3>
            <p className="subtitle">{isKn ? 'ಸಾರ್ವಜನಿಕರ ದೂರು ಸಲ್ಲಿಕೆ ಮತ್ತು ಪೋಲಿಸ್ ಪರಿಶೀಲನಾ ವ್ಯವಸ್ಥೆ' : 'Public Cyber Incident Reporting & Police Verification Vault'}</p>
          </div>
        </div>

        <div className="mode-toggle-group">
          <button
            className={`mode-btn ${activeTab === 'citizen' ? 'active' : ''}`}
            onClick={() => setActiveTab('citizen')}
          >
            <User size={16} />
            <span>{isKn ? 'ಜನರ ದೂರು ನೋಂದಣಿ' : 'Citizen Public Portal'}</span>
          </button>
          <button
            className={`mode-btn ${activeTab === 'police' ? 'active' : ''}`}
            onClick={() => setActiveTab('police')}
          >
            <FileText size={16} />
            <span>{isKn ? 'ಪೋಲಿಸ್ ಪರಿಶೀಲನೆ (Vault)' : 'Police FIR Vault'}</span>
          </button>
        </div>
      </header>

      {/* MODE 1: PUBLIC CITIZEN COMPLAINT FORM */}
      {activeTab === 'citizen' && (
        <div className="citizen-portal-body">
          {!submittedReceipt ? (
            <form className="complaint-form-card glass" onSubmit={handleCitizenSubmit}>
              <h4 className="form-section-title">
                <FileText size={18} className="text-primary" />
                <span>{isKn ? 'ಸೈಬರ್/ಅಪರಾಧ ದೂರು ಅರ್ಜಿ ನಮೂನೆ' : 'File New Cyber / Crime Complaint'}</span>
              </h4>

              {/* Category Selector Buttons */}
              <div className="category-selection-area">
                <label className="input-label">{isKn ? 'ಅಪರಾಧದ ಪ್ರಕಾರವನ್ನು ಆಯ್ಕೆಮಾಡಿ:' : 'Select Complaint Category:'}</label>
                <div className="category-chips-grid">
                  {categories.map((c) => (
                    <button
                      type="button"
                      key={c.id}
                      className={`cat-chip-btn ${incidentCategory === c.id ? 'active' : ''}`}
                      onClick={() => setIncidentCategory(c.id)}
                    >
                      {c.icon}
                      <span>{c.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Form Input Fields */}
              <div className="form-grid-inputs">
                <div className="input-group">
                  <label>{isKn ? 'ದೂರುದಾರರ ಹೆಸರು (Full Name) *' : 'Complainant Full Name *'}</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ramesh Kumar / Anitha Rao"
                    value={complainantName}
                    onChange={(e) => setComplainantName(e.target.value)}
                  />
                </div>

                <div className="input-group">
                  <label>{isKn ? 'ಮೊಬೈಲ್ ಸಂಖ್ಯೆ (Mobile No) *' : 'Contact Mobile Number *'}</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 98450XXXXX"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                  />
                </div>

                <div className="input-group">
                  <label>{isKn ? 'ಘಟನೆ ನಡೆದ ದಿನಾಂಕ (Incident Date)' : 'Incident Date'}</label>
                  <input
                    type="date"
                    value={incidentDate}
                    onChange={(e) => setIncidentDate(e.target.value)}
                  />
                </div>

                <div className="input-group">
                  <label>{isKn ? 'ಪೋಲಿಸ್ ಠಾಣೆ (Police Jurisdiction)' : 'Police Station Jurisdiction'}</label>
                  <select
                    value={policeStation}
                    onChange={(e) => setPoliceStation(e.target.value)}
                  >
                    <option value="Indiranagar PS (Bengaluru East)">Indiranagar PS (Bengaluru East)</option>
                    <option value="Koramangala PS (Bengaluru South)">Koramangala PS (Bengaluru South)</option>
                    <option value="Whitefield Cyber Cell PS">Whitefield Cyber Cell PS</option>
                    <option value="Devaraja PS (Mysuru City)">Devaraja PS (Mysuru City)</option>
                    <option value="Coastal Marine PS (Mangaluru)">Coastal Marine PS (Mangaluru)</option>
                    <option value="Hubballi Urban Central PS">Hubballi Urban Central PS</option>
                  </select>
                </div>

                <div className="input-group">
                  <label>{isKn ? 'ಹಣಕಾಸು ನಷ್ಟದ ಮೊತ್ತ (Loss Amount in ₹)' : 'Financial Loss Amount (₹)'}</label>
                  <input
                    type="number"
                    placeholder="e.g. 50000"
                    value={lossAmount}
                    onChange={(e) => setLossAmount(e.target.value)}
                  />
                </div>

                <div className="input-group">
                  <label>{isKn ? 'IMEI ಸಂಖ್ಯೆ / ಬ್ಯಾಂಕ್ ಉಲ್ಲೇಖ (IMEI / Bank Txn Ref)' : 'IMEI Number / Bank Txn Ref'}</label>
                  <input
                    type="text"
                    placeholder="e.g. 8642010499... or SBI-TXN-998"
                    value={imeiOrBankRef}
                    onChange={(e) => setImeiOrBankRef(e.target.value)}
                  />
                </div>
              </div>

              <div className="input-group full-width">
                <label>{isKn ? 'ಘಟನೆಯ ವಿವರ (Complaint Description) *' : 'Detailed Complaint Description *'}</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Explain how the crime occurred, fake calls received, SMS links, or stolen location details..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>

              <button type="submit" className="btn-submit-complaint">
                <Send size={18} />
                <span>{isKn ? 'ದೂರು ಸಲ್ಲಿಸಿ (Submit Complaint)' : 'Submit Official Complaint'}</span>
              </button>
            </form>
          ) : (
            /* Success Receipt Card */
            <div className="receipt-success-card glass">
              <div className="receipt-top">
                <CheckCircle2 size={42} className="text-success pulse" />
                <h3>{isKn ? 'ದೂರು ಯಶಸ್ವಿಯಾಗಿ ನೋಂದಾಯಿಸಲ್ಪಟ್ಟಿದೆ!' : 'Complaint Registered Successfully!'}</h3>
                <p>{isKn ? 'ಕರ್ನಾಟಕ ರಾಜ್ಯ ಪೋಲಿಸ್ ಸೈಬರ್ ವಿಭಾಗವು ಪರಿಶೀಲಿಸುತ್ತಿದೆ.' : 'Karnataka State Police Cyber Division has received your report.'}</p>
              </div>

              <div className="receipt-details-box glass">
                <div className="r-row">
                  <label>Complaint Ref ID:</label>
                  <span className="r-val highlight">{submittedReceipt.id}</span>
                </div>
                <div className="r-row">
                  <label>Complainant Name:</label>
                  <span>{submittedReceipt.name}</span>
                </div>
                <div className="r-row">
                  <label>Category:</label>
                  <span>{submittedReceipt.categoryLabel}</span>
                </div>
                <div className="r-row">
                  <label>Jurisdiction:</label>
                  <span>{submittedReceipt.station}</span>
                </div>
                <div className="r-row">
                  <label>Current Status:</label>
                  <span className="r-val status">{submittedReceipt.status}</span>
                </div>
              </div>

              <div className="receipt-actions">
                <button className="btn-download-pdf" onClick={() => downloadReceiptPdf(submittedReceipt)}>
                  <FileText size={18} />
                  <span>{isKn ? 'ರಶೀದಿ PDF ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ' : 'Download Receipt PDF'}</span>
                </button>
                <button className="btn-new-complaint" onClick={() => setSubmittedReceipt(null)}>
                  <span>{isKn ? 'ಮತ್ತೊಂದು ದೂರು ಸಲ್ಲಿಸಿ' : 'File Another Complaint'}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* MODE 2: POLICE VERIFICATION & FIR VAULT */}
      {activeTab === 'police' && (
        <div className="police-vault-body">
          <div className="vault-header-bar glass">
            <h4>
              <FileText size={18} className="text-primary" />
              <span>{isKn ? 'ಸಲ್ಲಿಕೆಯಾದ ಸಾರ್ವಜನಿಕ ದೂರುಗಳ ಲಾಗ್' : 'Live Citizen Complaint Vault'} ({complaintList.length} Records)</span>
            </h4>
            <span className="clearance-tag">{userRole.toUpperCase()} ACCESS</span>
          </div>

          <div className="complaint-cards-list">
            {complaintList.map((comp) => (
              <div key={comp.id} className="comp-vault-card glass">
                <div className="card-top-info">
                  <div className="comp-id-badge">
                    <Smartphone size={16} className="text-primary" />
                    <span>{comp.id}</span>
                  </div>
                  <div className="status-pill">{comp.status}</div>
                </div>

                <div className="comp-main-grid">
                  <div className="c-box">
                    <label>{isKn ? 'ದೂರುದಾರರು:' : 'Complainant:'}</label>
                    <span className="c-name">{comp.name} ({comp.mobile})</span>
                  </div>

                  <div className="c-box">
                    <label>{isKn ? 'ಪ್ರಕಾರ:' : 'Category:'}</label>
                    <span>{comp.categoryLabel}</span>
                  </div>

                  <div className="c-box">
                    <label>{isKn ? 'ಠಾಣೆ ವಲಯ:' : 'Station:'}</label>
                    <span>{comp.station}</span>
                  </div>

                  <div className="c-box">
                    <label>{isKn ? 'ನಷ್ಟ / ವಿವರ:' : 'Loss / Ref:'}</label>
                    <span className="text-warning">{comp.amount} • {comp.refDetail}</span>
                  </div>
                </div>

                <p className="comp-desc-text">"{comp.desc}"</p>

                <div className="comp-action-bar">
                  {comp.firConverted ? (
                    <div className="fir-linked-badge">
                      <CheckCircle2 size={16} className="text-success" />
                      <span>Converted to FIR: <strong>{comp.firId}</strong></span>
                    </div>
                  ) : (
                    <button className="btn-convert-fir" onClick={() => convertToFir(comp)}>
                      <ArrowRight size={16} />
                      <span>{isKn ? 'ಎಫ್‌ಐಆರ್ ಗೆ ಪರಿವರ್ತಿಸಿ (Convert to FIR)' : 'Convert Complaint to Official FIR'}</span>
                    </button>
                  )}

                  <button className="btn-pdf-mini" onClick={() => downloadReceiptPdf(comp)}>
                    <FileText size={14} />
                    <span>PDF</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CitizenComplaints;
