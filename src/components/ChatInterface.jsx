import { useState, useRef, useEffect } from 'react';
import { Send, Mic, Download, Loader2, Bot, User, MicOff, Sparkles, Volume2, VolumeX, Cpu, ShieldCheck, PhoneCall, PhoneOff, X, Radio, HelpCircle } from 'lucide-react';
import jsPDF from 'jspdf';
import { simulateRAGQuery } from '../data/mockData';
import { translations } from '../data/translations';
import './ChatInterface.css';

const ChatInterface = ({ language = 'en' }) => {
  const t = translations[language] || translations.en;

  const [activeAgent, setActiveAgent] = useState('core');
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'ai',
      text: t.aiGreeting
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isLiveModalOpen, setIsLiveModalOpen] = useState(false);
  const [liveState, setLiveState] = useState('idle'); // 'idle' | 'listening' | 'thinking' | 'speaking'
  const [liveTranscript, setLiveTranscript] = useState('');

  const messagesEndRef = useRef(null);
  const recognitionRef = useRef(null);

  // Sync initial message when language changes
  useEffect(() => {
    if (messages.length === 1) {
      setMessages([{
        id: 1,
        sender: 'ai',
        text: t.aiGreeting
      }]);
    }
  }, [language, t.aiGreeting]);

  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;

      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setInput(transcript);
        if (isLiveModalOpen) {
          setLiveTranscript(transcript);
          triggerLiveGeminiResponse(transcript);
        }
        setIsListening(false);
      };

      recognitionRef.current.onerror = () => {
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }
  }, [isLiveModalOpen]);

  // Speech Synthesis helper
  const speakText = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language === 'kn' ? 'kn-IN' : 'en-US';
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  const stopSpeech = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  const toggleVoiceInput = () => {
    if (!recognitionRef.current) {
      const msgs = {
        kn: "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆ ಬೆಂಬಲಿತವಾಗಿಲ್ಲ.",
        en: "Speech recognition is not supported in this browser."
      };
      alert(msgs[language] || msgs.en);
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      stopSpeech();
      recognitionRef.current.lang = language === 'kn' ? 'kn-IN' : 'en-US';
      recognitionRef.current.start();
      setIsListening(true);
    }
  };

  const startLiveVoiceSession = (agentId) => {
    setActiveAgent(agentId);
    setIsLiveModalOpen(true);
    setLiveState('listening');
    const initPrompt = language === 'kn'
      ? "ನಮಸ್ಕಾರ ತನಿಖಾಧಿಕಾರಿ. ಗೂಗಲ್ ಜೆಮಿನಿ ಸೈಬರ್ ಎಐ ಸಿದ್ಧವಾಗಿದೆ. ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಮಾತನಾಡಿ..."
      : "Greetings Investigator. Gemini 1.5 Pro 2-Way Voice Agent is ready. What would you like to investigate?";
    
    setLiveTranscript(initPrompt);
    speakText(initPrompt);

    if (recognitionRef.current) {
      recognitionRef.current.lang = language === 'kn' ? 'kn-IN' : 'en-US';
      try {
        recognitionRef.current.start();
      } catch (e) {
        // Speech recognition already active
      }
    }
  };

  const triggerLiveGeminiResponse = (queryText) => {
    setLiveState('thinking');
    setTimeout(() => {
      setLiveState('speaking');
      const responseText = simulateRAGQuery(queryText, language, activeAgent);
      
      // Proactive follow-up investigative question asked back by Gemini AI
      const proactiveQ = language === 'kn'
        ? "\n\n❓ [ಜೆಮಿನಿ ಎಐ ಪ್ರಶ್ನೆ]: ತನಿಖಾಧಿಕಾರಿಯವರೇ, ಶಂಕಿತರ ಬ್ಯಾಂಕ್ ಖಾತೆ 99212XXXX ನ ಮೇಲೆ ತಕ್ಷಣ ಸೈಬರ್ ಬ್ಲಾಕ್ ಮುಟ್ಟುಗೋಲು ಆದೇಶ ಹೊರಡಿಸಬೇಕೇ?"
        : "\n\n❓ [Gemini AI Follow-up Question]: Investigator, I detected suspicious activity on Bank Acc 99212XXXX & Crypto Wallet 0x8F9... Shall I initiate a cyber freeze order on these accounts?";

      const fullAiReply = responseText + proactiveQ;
      setLiveTranscript(fullAiReply);
      speakText(fullAiReply);

      setMessages(prev => [
        ...prev,
        { id: Date.now() - 1, sender: 'user', text: queryText },
        { id: Date.now(), sender: 'ai', text: fullAiReply }
      ]);
    }, 1400);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (textToSend = input) => {
    const text = textToSend.trim();
    if (!text) return;

    const userMsg = { id: Date.now(), sender: 'user', text: text };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const responseText = simulateRAGQuery(text, language, activeAgent);
      const proactiveQ = language === 'kn'
        ? "\n\n❓ [ಜೆಮಿನಿ ಎಐ ಪ್ರಶ್ನೆ]: ತನಿಖಾಧಿಕಾರಿಯವರೇ, ಶಂಕಿತರ ಬ್ಯಾಂಕ್ ಖಾತೆ 99212XXXX ನ ಮೇಲೆ ತಕ್ಷಣ ಸೈಬರ್ ಬ್ಲಾಕ್ ಆದೇಶ ಹೊರಡಿಸಬೇಕೇ?"
        : "\n\n❓ [Gemini AI Follow-up Question]: Investigator, I detected suspicious activity on Bank Acc 99212XXXX & Crypto Wallet 0x8F9... Shall I initiate a cyber freeze order on these accounts?";

      const fullAiReply = responseText + proactiveQ;
      setMessages(prev => [...prev, { id: Date.now(), sender: 'ai', text: fullAiReply }]);
      setIsTyping(false);
      speakText(fullAiReply);
    }, 1200);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const exportToPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text('SCRB Cyber Intelligence - Gemini AI Conversation Log', 20, 20);
    doc.setFontSize(12);
    
    let yPos = 40;
    messages.forEach((msg) => {
      const prefix = msg.sender === 'ai' ? 'Gemini AI: ' : 'Investigator: ';
      const splitText = doc.splitTextToSize(prefix + msg.text, 170);
      
      if (yPos + (splitText.length * 7) > 280) {
        doc.addPage();
        yPos = 20;
      }
      
      doc.text(splitText, 20, yPos);
      yPos += (splitText.length * 7) + 5;
    });

    doc.save('SCRB_Gemini_Investigation_Log.pdf');
  };

  const suggestionPills = [
    { label: "🔍 Bengaluru Phishing", query: "Bengaluru Phishing" },
    { label: "📌 FIR-2023-0891", query: "FIR-2023-0891" },
    { label: "🚨 Ransomware Attack", query: "Ransomware" },
    { label: "👤 Ramesh Kumar", query: "Ramesh Kumar" },
    { label: "💊 Narcotics Mangaluru", query: "Narcotics Mangaluru" }
  ];

  const agentOptions = [
    { id: 'core', label: t.agentCore, badge: "Gemini 1.5 Pro Core" },
    { id: 'investigator', label: t.agentInvestigator, badge: "Deep Investigator" },
    { id: 'geo', label: t.agentGeo, badge: "Geo-Spatial Radar" },
    { id: 'financial', label: t.agentFinancial, badge: "Forensic Financial" },
    { id: 'profiling', label: t.agentProfiling, badge: "Biometric Profiling" }
  ];

  return (
    <div className="chat-container">
      {/* Top Header with Gemini Engine Indicator */}
      <div className="chat-header glass">
        <div className="chat-title">
          <div className="bot-icon-badge">
            <Cpu className="text-primary pulse" size={24} />
          </div>
          <div>
            <h3>{t.chatTitle}</h3>
            <p className="subtitle">{t.chatSubtitle}</p>
          </div>
        </div>
        
        <div className="header-actions">
          {isSpeaking ? (
            <button className="btn-speech-active" onClick={stopSpeech} title={t.stopSpeechBtn}>
              <VolumeX size={16} className="pulse text-danger" />
              <span>{t.stopSpeechBtn}</span>
            </button>
          ) : (
            <div className="gemini-engine-badge">
              <ShieldCheck size={14} className="text-success" />
              <span>Google Gemini 1.5 Pro Voice</span>
            </div>
          )}

          <button className="btn-export" onClick={exportToPDF} title={t.exportPdf}>
            <Download size={18} />
            <span>{t.exportPdf}</span>
          </button>
        </div>
      </div>

      {/* Gemini Multi-Agent Selector Bar */}
      <div className="agent-selector-bar glass">
        <span className="agent-label">{t.activeAgentLabel}</span>
        <div className="agent-chips">
          {agentOptions.map((ag) => (
            <button
              key={ag.id}
              className={`agent-chip ${activeAgent === ag.id ? 'active' : ''}`}
              onClick={() => startLiveVoiceSession(ag.id)}
              title={t.touchToSpeak}
            >
              <PhoneCall size={14} className="icon-call" />
              <span>{ag.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Suggestion Pills Bar */}
      <div className="suggestion-bar">
        <Sparkles size={16} className="text-warning" />
        <span>Quick Gemini Queries:</span>
        {suggestionPills.map((pill, idx) => (
          <button key={idx} className="pill-btn" onClick={() => handleSend(pill.query)}>
            {pill.label}
          </button>
        ))}
      </div>

      <div className="chat-messages">
        {messages.map((msg) => (
          <div key={msg.id} className={`message-wrapper ${msg.sender}`}>
            <div className={`message-avatar ${msg.sender}`}>
              {msg.sender === 'ai' ? <Bot size={18} /> : <User size={18} />}
            </div>
            <div className={`message-bubble ${msg.sender} glass`}>
              <div className="bubble-text">{msg.text}</div>

              {msg.sender === 'ai' && (
                <div className="msg-speak-bar">
                  <button className="btn-read-aloud" onClick={() => speakText(msg.text)}>
                    <Volume2 size={14} />
                    <span>{t.speakTextBtn}</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="message-wrapper ai">
             <div className="message-avatar ai">
              <Bot size={18} />
            </div>
            <div className="message-bubble ai typing glass">
              <Loader2 className="spinner" size={18} />
              <span>{t.analyzing}</span>
            </div>
          </div>
        )}

        {/* Audio Spectrum Animation while listening */}
        {isListening && (
          <div className="audio-wave-visualizer glass">
            <Volume2 size={20} className="text-primary pulse" />
            <span>{t.listening}</span>
            <div className="wave-bar bar-1"></div>
            <div className="wave-bar bar-2"></div>
            <div className="wave-bar bar-3"></div>
            <div className="wave-bar bar-4"></div>
            <div className="wave-bar bar-5"></div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <div className="chat-input-area glass">
        <button 
          className={`btn-icon ${isListening ? 'listening' : ''}`}
          onClick={toggleVoiceInput}
          title={isListening ? t.listening : "Voice Input"}
        >
          {isListening ? <MicOff size={20} className="text-danger" /> : <Mic size={20} />}
        </button>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder={isListening ? t.listening : t.chatPlaceholder}
          rows={1}
        />
        <button className="btn-send" onClick={() => handleSend(input)} disabled={!input.trim()}>
          <Send size={18} />
        </button>
      </div>

      {/* Interactive Gemini Live Voice Agent Calling Modal */}
      {isLiveModalOpen && (
        <div className="gemini-live-modal-overlay glass">
          <div className="gemini-live-modal-card glass">
            <button className="btn-close-modal" onClick={() => { setIsLiveModalOpen(false); stopSpeech(); }}>
              <X size={20} />
            </button>

            <div className="live-header">
              <Radio size={18} className="pulse-icon text-danger" />
              <span>{t.liveAgentModalTitle}</span>
            </div>

            {/* Glowing Gemini Orb Visualizer */}
            <div className={`gemini-voice-orb ${liveState}`}>
              <div className="orb-core"></div>
              <div className="orb-ring ring-1"></div>
              <div className="orb-ring ring-2"></div>
              <div className="orb-ring ring-3"></div>
            </div>

            <div className="live-state-status">
              {liveState === 'listening' && <span className="status-text listening">{t.liveAgentListening}</span>}
              {liveState === 'thinking' && <span className="status-text thinking">Gemini 1.5 Pro Thinking & Formulating Question...</span>}
              {liveState === 'speaking' && <span className="status-text speaking">{t.liveAgentSpeaking}</span>}
            </div>

            <div className="live-transcript-box glass">
              <p>{liveTranscript}</p>
            </div>

            <div className="live-action-buttons">
              <button 
                className="btn-mic-live"
                onClick={() => startLiveVoiceSession(activeAgent)}
              >
                <Mic size={22} />
                <span>Speak to Gemini</span>
              </button>
              <button className="btn-end-live" onClick={() => { setIsLiveModalOpen(false); stopSpeech(); }}>
                <PhoneOff size={22} />
                <span>End Gemini Voice Call</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatInterface;
