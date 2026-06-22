import React, { useState } from 'react';
import ScheduleView from './ScheduleView';
import SpeakerShowcase from './SpeakerShowcase';
import PromptArena from './PromptArena';

const ScheduleIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: '16px', height: '16px' }}>
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
    <line x1="16" y1="2" x2="16" y2="6"></line>
    <line x1="8" y1="2" x2="8" y2="6"></line>
    <line x1="3" y1="10" x2="21" y2="10"></line>
  </svg>
);

const SpeakersIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: '16px', height: '16px' }}>
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
    <circle cx="9" cy="7" r="4"></circle>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
  </svg>
);

const ArenaIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: '16px', height: '16px' }}>
    <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
    <polyline points="2 17 12 22 22 17"></polyline>
    <polyline points="2 12 12 17 22 12"></polyline>
  </svg>
);

export default function DashboardTabs() {
  const [activeTab, setActiveTab] = useState('schedule');

  const renderContent = () => {
    switch (activeTab) {
      case 'schedule':
        return <ScheduleView />;
      case 'speakers':
        return <SpeakerShowcase onViewSession={(tab) => setActiveTab(tab)} />;
      case 'arena':
        return <PromptArena />;
      default:
        return <ScheduleView />;
    }
  };

  return (
    <section className="panel dashboard-panel" id="dashboard-right-panel">
      <nav className="tabs-navigation">
        <button
          className={`tab-btn ${activeTab === 'schedule' ? 'active' : ''}`}
          onClick={() => setActiveTab('schedule')}
          id="tab-btn-schedule"
          aria-selected={activeTab === 'schedule'}
          role="tab"
        >
          <ScheduleIcon />
          <span>Live Agenda</span>
        </button>
        <button
          className={`tab-btn ${activeTab === 'speakers' ? 'active' : ''}`}
          onClick={() => setActiveTab('speakers')}
          id="tab-btn-speakers"
          aria-selected={activeTab === 'speakers'}
          role="tab"
        >
          <SpeakersIcon />
          <span>Key Speakers</span>
        </button>
        <button
          className={`tab-btn ${activeTab === 'arena' ? 'active' : ''}`}
          onClick={() => setActiveTab('arena')}
          id="tab-btn-arena"
          aria-selected={activeTab === 'arena'}
          role="tab"
        >
          <ArenaIcon />
          <span>Prompt Arena</span>
        </button>
      </nav>
      
      <div className="tab-content" id="dashboard-tab-content-area">
        {renderContent()}
      </div>
    </section>
  );
}
