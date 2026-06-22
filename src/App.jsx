import React from 'react';
import ChatWindow from './components/ChatWindow';
import DashboardTabs from './components/DashboardTabs';
import useChatbot from './hooks/useChatbot';

// SVG Logo Component for Lenovo GenAI Summit
const SparklesIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: '22px', height: '22px' }}>
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>
  </svg>
);

export default function App() {
  const { 
    personality, 
    setPersonality, 
    messages, 
    isTyping, 
    sendMessage 
  } = useChatbot();

  return (
    <main className="app-container" id="main-application-shell">
      {/* App Header */}
      <header className="app-header" id="summit-header">
        <div className="brand-section">
          <div className="brand-logo" aria-hidden="true">
            <SparklesIcon />
          </div>
          <div className="brand-text">
            <h1>LENOVO GENAI SUMMIT 2026</h1>
            <p>
              <span className="live-indicator"></span>
              <span>Prompt Engineering Hackathon & Core Tracks</span>
            </p>
          </div>
        </div>
        
        <div className="header-meta">
          <span className="meta-pill" id="header-location-tag">Morrisville, NC & Online</span>
          <span className="meta-pill" id="header-date-tag">July 15 - 16, 2026</span>
        </div>
      </header>

      {/* Main Grid Layout */}
      <div className="dashboard-grid">
        {/* Left Side: Bot Chat */}
        <ChatWindow 
          messages={messages} 
          isTyping={isTyping} 
          personality={personality} 
          setPersonality={setPersonality} 
          onSendMessage={sendMessage}
        />

        {/* Right Side: Event Guide & Prompt Playground */}
        <DashboardTabs />
      </div>
    </main>
  );
}
