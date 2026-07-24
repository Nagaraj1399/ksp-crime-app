import { useState } from 'react';
import { Network, Search, DollarSign, ShieldAlert, ArrowRight, X, FileText, Calendar, MapPin, Phone, Car } from 'lucide-react';
import { mockFirData } from '../data/mockData';
import { translations } from '../data/translations';
import './NetworkGraph.css';

const NetworkGraph = ({ language = 'en' }) => {
  const t = translations[language] || translations.en;

  const allNodes = [
    { id: '1', label: 'Ramesh Kumar', type: 'suspect', status: 'High Risk', firIds: ['FIR-2023-0891', 'FIR-2023-0945'] },
    { id: '2', label: 'FIR-2023-0891 (Indiranagar)', type: 'incident', status: 'Under Investigation', firIds: ['FIR-2023-0891'] },
    { id: '3', label: 'SBI Acc: 99212XXXX', type: 'financial', status: 'Flagged', firIds: ['FIR-2023-0891'] },
    { id: '4', label: 'HDFC Acc: 44102XXXX', type: 'financial', status: 'Frozen', firIds: ['FIR-2023-0891', 'FIR-2023-0945'] },
    { id: '5', label: 'Syndicate Alpha', type: 'gang', status: 'Organized Group', firIds: ['FIR-2023-0945'] },
    { id: '6', label: 'Vikram Spider Singh', type: 'suspect', status: 'Charge-sheeted', firIds: ['FIR-2023-0912'] },
    { id: '7', label: 'FIR-2024-0155 (Mangaluru)', type: 'incident', status: 'High Alert', firIds: ['FIR-2024-0155'] },
    { id: '8', label: 'Kevin DSouza', type: 'suspect', status: 'Narcotics Watchlist', firIds: ['FIR-2024-0155'] },
    { id: '9', label: 'Crypto Wallet 0x8F9...2A', type: 'crypto', status: 'Ransomware Payout', firIds: ['FIR-2023-0945'] },
    { id: '10', label: 'Nagaraj Don Gowda', type: 'suspect', status: 'Illegal Arms', firIds: ['FIR-2024-0102'] },
    { id: '11', label: 'Phone: +91 98860XXXXX', type: 'phone', status: 'Tapped / Wiretap', firIds: ['FIR-2024-0520'] },
    { id: '12', label: 'KA-01-MJ-9921 (SUV)', type: 'vehicle', status: 'Seized', firIds: ['FIR-2024-0102'] }
  ];

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedNode, setSelectedNode] = useState(allNodes[0]);
  const [showFirModal, setShowFirModal] = useState(false);

  // Dynamic search filtering supporting broad queries
  const filteredNodes = allNodes.filter(node => 
    node.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
    node.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
    node.status.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleViewFirs = () => {
    if (!selectedNode) return;
    setShowFirModal(true);
  };

  const getRelatedFirs = () => {
    if (!selectedNode || !selectedNode.firIds) return mockFirData;
    const matching = mockFirData.filter(fir => selectedNode.firIds.includes(fir.id));
    return matching.length > 0 ? matching : mockFirData.slice(0, 2);
  };

  return (
    <div className="network-container">
      <header className="network-header glass">
        <div className="title-area">
          <Network className="text-primary" size={24} />
          <div>
            <h3>{t.netTitle}</h3>
            <p className="subtitle">{t.netSubtitle}</p>
          </div>
        </div>

        <div className="search-bar">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.netSearchPlaceholder}
          />
          {searchQuery && (
            <button className="btn-clear-search" onClick={() => setSearchQuery('')}>
              <X size={14} />
            </button>
          )}
        </div>
      </header>

      <div className="network-body">
        {/* Canvas Visualizer View */}
        <div className="graph-canvas glass">
          <div className="canvas-badge">{t.netCanvasBadge}</div>
          
          {filteredNodes.length > 0 ? (
            <div className="graph-nodes-grid">
              {filteredNodes.map((node) => (
                <div
                  key={node.id}
                  className={`graph-node ${node.type} ${selectedNode?.id === node.id ? 'active' : ''}`}
                  onClick={() => setSelectedNode(node)}
                >
                  <div className="node-icon">
                    {node.type === 'suspect' && <ShieldAlert size={20} />}
                    {node.type === 'financial' && <DollarSign size={20} />}
                    {node.type === 'crypto' && <DollarSign size={20} />}
                    {node.type === 'incident' && <Network size={20} />}
                    {node.type === 'gang' && <ShieldAlert size={20} />}
                    {node.type === 'phone' && <Phone size={20} />}
                    {node.type === 'vehicle' && <Car size={20} />}
                  </div>
                  <span className="node-label">{node.label}</span>
                  <span className="node-status">{node.status}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-nodes-found">
              <p>No nodes matching "{searchQuery}". Try searching "Ramesh", "Kevin", "Crypto", "Phone", "Vehicle", "Mysuru", "Mangaluru", or "SBI".</p>
            </div>
          )}
        </div>

        {/* Node Inspector Panel */}
        <div className="node-inspector glass">
          <h4>{t.netEntityDetails}</h4>
          {selectedNode ? (
            <div className="inspector-content">
              <div className="detail-item">
                <label>{t.netEntityName}:</label>
                <span>{selectedNode.label}</span>
              </div>
              <div className="detail-item">
                <label>{t.netEntityType}:</label>
                <span className="badge-type">{selectedNode.type}</span>
              </div>
              <div className="detail-item">
                <label>{t.netStatus}:</label>
                <span className="badge-status">{selectedNode.status}</span>
              </div>
              <div className="detail-item">
                <label>{t.netLinkedFirs}:</label>
                <span>{selectedNode.firIds ? selectedNode.firIds.length : 1} Record(s)</span>
              </div>

              <div className="action-box">
                <button className="btn-action" onClick={handleViewFirs}>
                  <span>{t.netViewFirsBtn}</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          ) : (
            <div className="inspector-placeholder">
              <p>{t.netInspectPrompt}</p>
            </div>
          )}
        </div>
      </div>

      {/* FIR Details Modal */}
      {showFirModal && (
        <div className="modal-overlay">
          <div className="modal-content glass">
            <div className="modal-header">
              <div className="modal-title">
                <FileText className="text-primary" size={24} />
                <div>
                  <h3>Linked FIR Records for {selectedNode?.label}</h3>
                  <p className="subtitle">Database Evidence Trail</p>
                </div>
              </div>
              <button className="btn-close" onClick={() => setShowFirModal(false)}>
                <X size={20} />
              </button>
            </div>

            <div className="modal-body">
              {getRelatedFirs().map((fir) => (
                <div key={fir.id} className="fir-card glass">
                  <div className="fir-card-header">
                    <span className="fir-id">{fir.id}</span>
                    <span className="fir-status-badge">{fir.status}</span>
                  </div>

                  <div className="fir-card-details">
                    <div className="detail-chip">
                      <MapPin size={14} />
                      <span>{fir.station} ({fir.district})</span>
                    </div>
                    <div className="detail-chip">
                      <Calendar size={14} />
                      <span>{fir.date}</span>
                    </div>
                    <div className="detail-chip type">
                      <span>Type: {fir.type}</span>
                    </div>
                  </div>

                  <div className="fir-people">
                    <div>
                      <strong>Accused:</strong> {fir.accused.join(', ')}
                    </div>
                    <div>
                      <strong>Victims:</strong> {fir.victims.join(', ')}
                    </div>
                  </div>

                  <div className="fir-summary">
                    <p><strong>Summary:</strong> {fir.summary}</p>
                    {fir.kannada_summary && (
                      <p className="kannada-text"><strong>ಸಾರಾಂಶ:</strong> {fir.kannada_summary}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="modal-footer">
              <button className="btn-secondary" onClick={() => setShowFirModal(false)}>
                Close Window
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NetworkGraph;
