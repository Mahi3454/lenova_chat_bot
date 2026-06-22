import React, { useState, useRef, useEffect } from 'react';

// Simple helper to parse basic markdown format into JSX
const formatMessageText = (text) => {
  if (!text) return '';
  return text.split('\n').map((line, lineIdx) => {
    // Check if line is bullet point
    if (line.startsWith('* ')) {
      const parts = parseBold(line.substring(2));
      return <li key={lineIdx} style={{ marginLeft: '16px', marginBottom: '4px' }}>{parts}</li>;
    }
    
    const parts = parseBold(line);
    return <p key={lineIdx} style={{ marginBottom: '6px', minHeight: line.trim() === '' ? '8px' : 'auto' }}>{parts}</p>;
  });
};

const parseBold = (text) => {
  const boldRegex = /\*\*(.*?)\*\*/g;
  const parts = [];
  let lastIndex = 0;
  let match;

  while ((match = boldRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.substring(lastIndex, match.index));
    }
    parts.push(<strong key={match.index} style={{ color: '#fff', fontWeight: 600 }}>{match[1]}</strong>);
    lastIndex = boldRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.substring(lastIndex));
  }

  return parts.length > 0 ? parts : text;
};

// SVG Icons
const SendIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-send" style={{ width: '18px', height: '18px' }}>
    <line x1="22" y1="2" x2="11" y2="13"></line>
    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
  </svg>
);

const RobotIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="10" rx="2"></rect>
    <circle cx="12" cy="5" r="2"></circle>
    <path d="M12 7v4"></path>
    <line x1="8" y1="16" x2="8" y2="16"></line>
    <line x1="16" y1="16" x2="16" y2="16"></line>
  </svg>
);

const UserIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
    <circle cx="12" cy="7" r="4"></circle>
  </svg>
);

const CHIPS_BY_PERSONALITY = {
  concierge: [
    "Tell me about the Summit schedule",
    "Who is speaking?",
    "Where is the venue?",
    "What is the Prompt Engineering Arena?"
  ],
  tech: [
    "Tell me about the Local LLM tracks",
    "What hardware specs are recommended?",
    "Intel Core Ultra & Snapdragon X Elite info",
    "Tell me about OpenVINO optimization"
  ],
  hackathon: [
    "How do I join the Hackathon?",
    "What are the hackathon prizes?",
    "Practice in the Prompt Arena",
    "Where is the hackathon hosted?"
  ]
};

export default function ChatWindow({ 
  messages, 
  isTyping, 
  personality, 
  setPersonality, 
  onSendMessage 
}) {
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef(null);

  // Auto scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    onSendMessage(inputValue);
    setInputValue('');
  };

  const handleChipClick = (chipText) => {
    onSendMessage(chipText);
  };

  return (
    <section className="panel chat-panel" id="chatbot-panel">
      <header className="chat-header">
        <div className="chat-bot-info">
          <div className="bot-avatar-container">
            <RobotIcon />
          </div>
          <div>
            <h2 className="bot-name">Lenovo Summit AI</h2>
            <div className="bot-status">
              <span className="live-indicator"></span>
              <span>Online • Assistant</span>
            </div>
          </div>
        </div>
        
        <div className="personality-selector">
          <select 
            id="agent-personality-select"
            value={personality} 
            onChange={(e) => setPersonality(e.target.value)}
            aria-label="Select Chatbot Agent Personality"
          >
            <option value="concierge">Concierge Bot</option>
            <option value="tech">Tech Specialist</option>
            <option value="hackathon">Hackathon Guide</option>
          </select>
        </div>
      </header>

      <div className="chat-messages" id="chat-messages-container">
        {messages.map((msg) => (
          <div key={msg.id} className={`message-wrapper ${msg.sender}`}>
            <div className="msg-avatar">
              {msg.sender === 'user' ? <UserIcon /> : <RobotIcon />}
            </div>
            <div className="message-bubble">
              {msg.sender === 'user' ? <p>{msg.text}</p> : <div>{formatMessageText(msg.text)}</div>}
              <span className="message-time">{msg.timestamp}</span>
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="message-wrapper bot">
            <div className="msg-avatar">
              <RobotIcon />
            </div>
            <div className="typing-bubble" id="chat-typing-indicator">
              <span className="dot"></span>
              <span className="dot"></span>
              <span className="dot"></span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="chat-input-container">
        <div className="quick-chips" id="quick-replies-chips">
          {CHIPS_BY_PERSONALITY[personality]?.map((chipText, index) => (
            <button 
              key={index} 
              className="chip"
              onClick={() => handleChipClick(chipText)}
              id={`quick-chip-${index}`}
            >
              {chipText}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="input-box-wrapper">
          <input
            type="text"
            className="chat-input"
            id="chat-input-field"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Type your message here..."
            disabled={isTyping}
            autoComplete="off"
          />
          <button 
            type="submit" 
            className="send-btn" 
            id="chat-send-button"
            disabled={!inputValue.trim() || isTyping}
            aria-label="Send Message"
          >
            <SendIcon />
          </button>
        </form>
      </div>
    </section>
  );
}
