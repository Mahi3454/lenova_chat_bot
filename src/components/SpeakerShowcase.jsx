import React from 'react';

const SPEAKERS_DATA = [
  {
    id: 'sp1',
    name: 'Dr. Aris Thorne',
    role: 'Chief AI Scientist, Lenovo Research',
    bio: 'Dr. Thorne leads Lenovo\'s research division focusing on edge intelligence, local model optimization, and hybrid architectures. Previously, he led neural systems research at the MIT Media Lab.',
    topic: 'Edge Intelligence & Local Optimization',
    session: 'Opening Keynote: The Future of Edge AI on Lenovo Hardware',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'sp2',
    name: 'Sarah Chen',
    role: 'Founder, PromptLab',
    bio: 'Sarah is an industry pioneer in context window utilization and prompt engineering. She consults Fortune 500 companies on formatting constraints, safety guarding, and few-shot calibration workflows.',
    topic: 'Prompt Structuring & Context Constraints',
    session: 'Prompt Engineering 101: Crafting High-Performance LLM Inputs',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'sp3',
    name: 'Marcus Vance',
    role: 'Principal Systems Engineer, Intel',
    bio: 'Marcus has spent 15 years optimizing silicon performance for machine learning workloads. Currently, he heads the Intel-OpenVINO optimization integrations for localized client neural network accelerators.',
    topic: 'Hardware-Accelerated Local Inference',
    session: 'Workshop: Local LLM Execution & OpenVINO Optimization',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80'
  }
];

const ExternalIcon = () => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    style={{ width: '14px', height: '14px' }}
  >
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
    <polyline points="15 3 21 3 21 9"></polyline>
    <line x1="10" y1="14" x2="21" y2="3"></line>
  </svg>
);

export default function SpeakerShowcase({ onViewSession }) {
  return (
    <div className="speakers-grid" id="speakers-showcase-grid">
      {SPEAKERS_DATA.map((speaker) => (
        <div key={speaker.id} className="speaker-card" id={`speaker-card-${speaker.id}`}>
          <div className="speaker-banner">
            <div className="speaker-avatar-wrap">
              <img 
                src={speaker.avatar} 
                alt={speaker.name} 
                className="speaker-avatar-img"
              />
            </div>
          </div>
          
          <div className="speaker-body">
            <div>
              <h3 className="speaker-name">{speaker.name}</h3>
              <p className="speaker-role">{speaker.role}</p>
            </div>
            
            <p className="speaker-bio">{speaker.bio}</p>
            
            <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                <span style={{ fontWeight: '600', color: 'var(--text-sub)' }}>Topic:</span> {speaker.topic}
              </div>
              
              <button 
                className="speaker-session-link"
                onClick={() => onViewSession && onViewSession('schedule')}
                id={`speaker-session-${speaker.id}`}
                aria-label={`View schedule session for ${speaker.name}`}
              >
                <ExternalIcon />
                <span style={{ textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                  {speaker.session}
                </span>
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
