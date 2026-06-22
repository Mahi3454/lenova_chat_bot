import React, { useState } from 'react';

const AGENDA_DATA = [
  {
    id: 's1',
    day: 1,
    time: '09:00 AM - 10:30 AM',
    title: 'Opening Keynote: The Future of Edge AI on Lenovo Hardware',
    description: 'Dr. Aris Thorne discusses Lenovo\'s roadmap for local AI acceleration, demonstrating NPU capabilities on ThinkPad Copilot+ PCs and local server orchestration with ThinkStation PX.',
    type: 'keynote',
    speaker: 'Dr. Aris Thorne',
    speakerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80'
  },
  {
    id: 's2',
    day: 1,
    time: '11:30 AM - 12:45 PM',
    title: 'Prompt Engineering 101: Crafting High-Performance LLM Inputs',
    description: 'Learn the principles of context engineering, few-shot prompting patterns, and benchmarking techniques on localized neural execution engines.',
    type: 'workshop',
    speaker: 'Sarah Chen',
    speakerAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80'
  },
  {
    id: 's3',
    day: 1,
    time: '02:00 PM - 03:15 PM',
    title: 'Panel: Security, Safety & Governance in Enterprise GenAI',
    description: 'Industry leaders debate data privacy under local vs cloud models, protecting proprietary assets, and Lenovo\'s approach to security with ThinkShield.',
    type: 'keynote',
    speaker: 'Lenovo AI Panel',
    speakerAvatar: ''
  },
  {
    id: 's4',
    day: 2,
    time: '09:30 AM - 11:30 AM',
    title: 'Workshop: Local LLM Execution & OpenVINO Optimization',
    description: 'Marcus Vance guides developers in running large models (Llama-3, Mistral) locally on Intel-powered ThinkStation PX rigs using Intel OpenVINO toolkit.',
    type: 'workshop',
    speaker: 'Marcus Vance',
    speakerAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&q=80'
  },
  {
    id: 's5',
    day: 2,
    time: '01:00 PM - 04:30 PM',
    title: 'Lenovo Prompt Arena Hackathon',
    description: 'The ultimate prompt engineering showcase. Program local LLMs under token budget constraints to solve critical industry case studies.',
    type: 'hackathon',
    speaker: 'Hackathon Committee',
    speakerAvatar: ''
  },
  {
    id: 's6',
    day: 2,
    time: '04:30 PM - 05:00 PM',
    title: 'Project Demos & Closing Ceremony',
    description: 'Presentation of the top 3 hackathon hacks, prize distributions (including ThinkPad laptops), and closing remarks.',
    type: 'break',
    speaker: 'Dr. Aris Thorne',
    speakerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80'
  }
];

const BellIcon = ({ active }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill={active ? "currentColor" : "none"} 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    style={{ width: '16px', height: '16px' }}
  >
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
    <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
  </svg>
);

const SearchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);

const CalendarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
    <line x1="16" y1="2" x2="16" y2="6"></line>
    <line x1="8" y1="2" x2="8" y2="6"></line>
    <line x1="3" y1="10" x2="21" y2="10"></line>
  </svg>
);

export default function ScheduleView() {
  const [dayFilter, setDayFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [reminders, setReminders] = useState({});

  const toggleReminder = (id, sessionTitle) => {
    setReminders(prev => {
      const isSet = !prev[id];
      if (isSet) {
        // Mock reminder trigger
        alert(`🔔 Reminder set for: "${sessionTitle}"! We will alert you 10 minutes before it starts.`);
      }
      return { ...prev, [id]: isSet };
    });
  };

  const filteredAgenda = AGENDA_DATA.filter(item => {
    const matchesDay = dayFilter === 'all' || item.day === parseInt(dayFilter);
    const matchesSearch = 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) || 
      item.speaker.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDay && matchesSearch;
  });

  return (
    <div className="schedule-container" id="agenda-section">
      <div className="filters-bar">
        <div className="filter-btn-group" role="group" aria-label="Filter schedule by day">
          <button 
            className={`filter-btn ${dayFilter === 'all' ? 'active' : ''}`}
            onClick={() => setDayFilter('all')}
            id="filter-day-all"
          >
            All Days
          </button>
          <button 
            className={`filter-btn ${dayFilter === '1' ? 'active' : ''}`}
            onClick={() => setDayFilter('1')}
            id="filter-day-1"
          >
            Day 1
          </button>
          <button 
            className={`filter-btn ${dayFilter === '2' ? 'active' : ''}`}
            onClick={() => setDayFilter('2')}
            id="filter-day-2"
          >
            Day 2
          </button>
        </div>

        <div className="search-input-wrapper">
          <SearchIcon />
          <input 
            type="text" 
            className="schedule-search" 
            id="schedule-search-input"
            placeholder="Search sessions..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search schedule"
          />
        </div>
      </div>

      <div className="timeline" id="schedule-timeline-feed">
        {filteredAgenda.length > 0 ? (
          filteredAgenda.map((item) => (
            <div key={item.id} className="timeline-item active">
              <div className="timeline-dot">
                <CalendarIcon />
              </div>
              <div className="timeline-card">
                <div className="card-header-row">
                  <div className="time-slot">
                    <span>{item.time}</span>
                    <span style={{ color: 'var(--text-muted)' }}>•</span>
                    <span style={{ color: 'var(--text-sub)' }}>Day {item.day}</span>
                  </div>
                  <span className={`session-tag ${item.type}`}>
                    {item.type.toUpperCase()}
                  </span>
                </div>

                <h3 className="session-title">{item.title}</h3>
                <p className="session-desc">{item.description}</p>

                <div className="session-footer">
                  <div className="session-speaker">
                    {item.speakerAvatar ? (
                      <img 
                        src={item.speakerAvatar} 
                        alt={item.speaker} 
                        className="speaker-micro-avatar"
                      />
                    ) : (
                      <div className="speaker-micro-avatar" style={{ background: 'var(--accent-purple)', opacity: 0.7 }} />
                    )}
                    <span>{item.speaker}</span>
                  </div>

                  <button 
                    className={`reminder-btn ${reminders[item.id] ? 'active' : ''}`}
                    onClick={() => toggleReminder(item.id, item.title)}
                    id={`reminder-btn-${item.id}`}
                    aria-label={`Set reminder for ${item.title}`}
                  >
                    <BellIcon active={reminders[item.id]} />
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="results-placeholder" style={{ padding: '40px 0' }}>
            <p>No sessions found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
}
