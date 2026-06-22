import React, { useState } from 'react';

const CHALLENGES = [
  {
    id: 'ch1',
    title: 'JSON Entity Extractor',
    description: 'Create a prompt that extracts names and products from a customer transcript. The output must contain ONLY a JSON object with keys "names" and "products". No preamble, no explanation, no markdown tags.',
    testInput: 'Support Chat: "Hello, my name is John Miller. I am calling because my Lenovo ThinkPad X1 Carbon is having battery issues. The charger was purchased yesterday."',
    constraints: [
      { id: 'c1', text: 'Output must be valid JSON', check: (out) => { try { JSON.parse(out); return true; } catch(e) { return false; } } },
      { id: 'c2', text: 'Response under 100 characters', check: (out) => out.length < 100 },
      { id: 'c3', text: 'Extracts "John Miller" & "ThinkPad X1 Carbon"', check: (out) => out.toLowerCase().includes('john miller') && out.toLowerCase().includes('thinkpad') }
    ],
    hint: 'Include "no markdown", "JSON only", and "no explanations" in your prompt instructions.'
  },
  {
    id: 'ch2',
    title: 'Strict Three-Word Summarizer',
    description: 'Write a prompt that summarizes the input text into EXACTLY three words, capitalized, and separated by hyphens (e.g., AI-CHANGES-SOFTWARE). No trailing punctuation, no prefix.',
    testInput: '"Generative AI is changing the landscape of software engineering by automating code generation, reducing cycles, and introducing new paradigms like prompt engineering."',
    constraints: [
      { id: 'c1', text: 'Exactly three words', check: (out) => out.trim().split('-').length === 3 },
      { id: 'c2', text: 'All uppercase characters', check: (out) => out === out.toUpperCase() && /[A-Z]/.test(out) },
      { id: 'c3', text: 'Separated by hyphens only', check: (out) => !out.includes(' ') && out.includes('-') }
    ],
    hint: 'Give an example in your prompt like "WORD-WORD-WORD" and demand uppercase only.'
  }
];

const MOCK_LEADERBOARD = [
  { rank: 1, name: 'AI_Wizard_2026', score: 98, challenge: 'JSON Extractor' },
  { rank: 2, name: 'PromptQueen', score: 95, challenge: 'JSON Extractor' },
  { rank: 3, name: 'Vance_Intel_Fan', score: 91, challenge: 'Summarizer' },
  { rank: 4, name: 'Lenovo_Innovator', score: 86, challenge: 'JSON Extractor' }
];

// SVG Icons
const PlayIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ width: '16px', height: '16px' }}>
    <polygon points="5 3 19 12 5 21 5 3"></polygon>
  </svg>
);

const TrophyIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: '16px', height: '16px', color: 'var(--accent-yellow)' }}>
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path>
    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path>
    <path d="M4 22h16"></path>
    <path d="M10 14.66V17c0 .55-.45 1-1 1H4v2h16v-2h-5c-.55 0-1-.45-1-1v-2.34"></path>
    <path d="M12 2a6 6 0 0 1 6 6v3.58a6 6 0 0 1-5.92 6H11.9a6 6 0 0 1-5.9-6V8a6 6 0 0 1 6-6z"></path>
  </svg>
);

const InfoIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: '18px', height: '18px' }}>
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="12" y1="16" x2="12" y2="12"></line>
    <line x1="12" y1="8" x2="12.01" y2="8"></line>
  </svg>
);

export default function PromptArena() {
  const [selectedChIndex, setSelectedChIndex] = useState(0);
  const [userPrompt, setUserPrompt] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [results, setResults] = useState(null);
  const [leaderboard, setLeaderboard] = useState(MOCK_LEADERBOARD);

  const challenge = CHALLENGES[selectedChIndex];

  const handleChallengeChange = (e) => {
    setSelectedChIndex(parseInt(e.target.value));
    setUserPrompt('');
    setResults(null);
  };

  const executePromptEval = () => {
    if (!userPrompt.trim()) return;
    setIsRunning(true);
    setResults(null);

    // Simulate LLM execution
    setTimeout(() => {
      let outputText = '';
      const promptLower = userPrompt.toLowerCase();

      // Simple heuristic simulator for Challenge 1 (JSON Entity Extractor)
      if (challenge.id === 'ch1') {
        const wantsJson = promptLower.includes('json') || promptLower.includes('object') || promptLower.includes('format');
        const wantsNoExpl = promptLower.includes('no explain') || promptLower.includes('only') || promptLower.includes('no preamble') || promptLower.includes('omit');
        
        if (wantsJson && wantsNoExpl) {
          outputText = '{"names":["John Miller"],"products":["ThinkPad X1 Carbon"]}';
        } else if (wantsJson) {
          outputText = 'Here is the JSON you requested:\n```json\n{"names": ["John Miller"], "products": ["ThinkPad X1 Carbon"]}\n```';
        } else {
          outputText = 'The customer is John Miller and he is using a Lenovo ThinkPad X1 Carbon.';
        }
      } 
      // Simple heuristic simulator for Challenge 2 (Strict Three-Word Summarizer)
      else {
        const wantsHyphens = promptLower.includes('hyphen') || promptLower.includes('-') || promptLower.includes('join');
        const wantsCap = promptLower.includes('capital') || promptLower.includes('uppercase');
        const wantsThree = promptLower.includes('three') || promptLower.includes('3 word');

        if (wantsHyphens && wantsCap && wantsThree) {
          outputText = 'AI-CHANGES-SOFTWARE';
        } else if (wantsThree && wantsCap) {
          outputText = 'AI CHANGES SOFTWARE';
        } else if (wantsThree) {
          outputText = 'AI changes software';
        } else {
          outputText = 'Generative-AI-software-development';
        }
      }

      // Run constraint checks
      const checks = challenge.constraints.map(cons => ({
        id: cons.id,
        text: cons.text,
        passed: cons.check(outputText)
      }));

      const passedCount = checks.filter(c => c.passed).length;
      
      // Calculate score based on constraints passed and prompt efficiency (shorter prompts get +10 bonus pts!)
      const promptLengthPenalty = Math.max(0, Math.floor((userPrompt.length - 80) / 10));
      let baseScore = Math.round((passedCount / challenge.constraints.length) * 90);
      if (passedCount === challenge.constraints.length) {
        // Bonus for efficient short prompts
        baseScore += Math.max(2, 10 - promptLengthPenalty);
      }
      const finalScore = Math.min(100, Math.max(0, baseScore));

      setResults({
        output: outputText,
        checks,
        score: finalScore,
        success: passedCount === challenge.constraints.length
      });

      // Update leaderboard if we scored well
      if (finalScore > 80) {
        setLeaderboard(prev => {
          const userEntry = prev.find(item => item.name === 'You (Current)');
          if (userEntry) {
            if (finalScore > userEntry.score) {
              userEntry.score = finalScore;
              userEntry.challenge = challenge.title;
            }
            return [...prev].sort((a,b) => b.score - a.score);
          } else {
            const newList = [...prev, { rank: 5, name: 'You (Current)', score: finalScore, challenge: challenge.title }];
            return newList.sort((a,b) => b.score - a.score).map((item, idx) => ({ ...item, rank: idx + 1 }));
          }
        });
      }

      setIsRunning(false);
    }, 1200);
  };

  return (
    <div className="prompt-arena-container" id="prompt-arena-section">
      <div className="arena-intro">
        <div className="arena-intro-icon">
          <InfoIcon />
        </div>
        <div className="arena-intro-text">
          <h3>Prompt Engineering Arena</h3>
          <p>
            Test your prompt structures against local LLM unit tests. Design a prompt that forces the LLM to adhere to strict format and size constraints. Shorter, precise prompts yield higher efficiency scores!
          </p>
        </div>
      </div>

      <div className="arena-layout">
        <div className="arena-challenge-panel">
          <div className="challenge-selector">
            <label htmlFor="challenge-dropdown">Select Challenge</label>
            <select 
              id="challenge-dropdown"
              value={selectedChIndex} 
              onChange={handleChallengeChange}
            >
              {CHALLENGES.map((ch, idx) => (
                <option key={ch.id} value={idx}>{ch.title}</option>
              ))}
            </select>
          </div>

          <div className="challenge-description" id="arena-challenge-rules">
            <h4>Description</h4>
            <p>{challenge.description}</p>
            
            <div style={{ marginTop: '10px' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--text-muted)' }}>Test Input:</span>
              <div className="output-content" style={{ marginTop: '4px', background: 'rgba(0,0,0,0.15)', maxHeight: '70px' }}>
                {challenge.testInput}
              </div>
            </div>

            <div className="challenge-constraints">
              {challenge.constraints.map((c) => (
                <span 
                  key={c.id} 
                  className={`constraint-badge ${results ? (results.checks.find(rc => rc.id === c.id)?.passed ? 'met' : 'failed') : ''}`}
                >
                  {c.text}
                </span>
              ))}
            </div>
            
            <div style={{ fontSize: '0.75rem', color: 'var(--accent-yellow)', marginTop: '8px', opacity: 0.9 }}>
              💡 <strong>Hint:</strong> {challenge.hint}
            </div>
          </div>

          <div className="arena-input-section">
            <div className="arena-input-header">
              <span>Your Prompt Instructions</span>
              <span className="char-counter">{userPrompt.length} chars</span>
            </div>
            <textarea
              className="arena-textarea"
              id="prompt-arena-input"
              value={userPrompt}
              onChange={(e) => setUserPrompt(e.target.value)}
              placeholder="e.g. You are a precise data extractor. Extract details from..."
              disabled={isRunning}
            />
          </div>

          <button 
            className="arena-run-btn" 
            id="prompt-arena-submit-btn"
            onClick={executePromptEval}
            disabled={isRunning || !userPrompt.trim()}
          >
            <PlayIcon />
            {isRunning ? 'Running Simulated Inference...' : 'Evaluate Prompt'}
          </button>
        </div>

        <div className="arena-results-panel">
          <div className="results-card" id="arena-results-feedback">
            {isRunning ? (
              <div className="results-placeholder">
                <div className="typing-bubble" style={{ background: 'transparent', border: 'none' }}>
                  <span className="dot"></span>
                  <span className="dot"></span>
                  <span className="dot"></span>
                </div>
                <p>Running local OpenVINO simulation...</p>
              </div>
            ) : results ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div className="score-badge-container">
                  <div className="score-number">{results.score}/100</div>
                  <div className="score-label">Efficiency Score</div>
                </div>

                <div className="output-panel">
                  <span className="output-label">Model Response Output</span>
                  <div className="output-content">{results.output}</div>
                </div>

                <div className={`feedback-alert ${results.success ? 'success' : 'failure'}`}>
                  {results.success ? (
                    <span>🎉 Outstanding! Your prompt passed all unit tests and constraints. You have been added to the Hackathon leaderboard.</span>
                  ) : (
                    <span>⚠️ Prompt failed constraints. Adjust instructions to ensure the model limits characters or outputs valid formats.</span>
                  )}
                </div>
              </div>
            ) : (
              <div className="results-placeholder">
                <RobotIcon />
                <p>Run your prompt to see the simulated LLM response output and evaluation grading details.</p>
              </div>
            )}
          </div>

          <div className="arena-leaderboard">
            <h4 className="leaderboard-title">
              <TrophyIcon />
              <span>Summit Prompt Leaderboard</span>
            </h4>
            <div className="leaderboard-list" id="prompt-leaderboard-list">
              {leaderboard.map((player, idx) => (
                <div 
                  key={idx} 
                  className="leaderboard-item"
                  style={{
                    borderLeft: player.name.includes('You') ? '3px solid var(--accent-green)' : 'none',
                    background: player.name.includes('You') ? 'rgba(16, 185, 129, 0.08)' : 'rgba(0, 0, 0, 0.15)'
                  }}
                >
                  <span className="leaderboard-rank">#{player.rank}</span>
                  <div className="leaderboard-user">
                    <span>{player.name}</span>
                    <span className="leaderboard-badge">{player.challenge}</span>
                  </div>
                  <span className="leaderboard-score">{player.score} pts</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Simple Robot Icon placeholder for results panel
const RobotIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ width: '40px', height: '40px', color: 'var(--text-muted)' }}>
    <rect x="3" y="11" width="18" height="10" rx="2"></rect>
    <circle cx="12" cy="5" r="2"></circle>
    <path d="M12 7v4"></path>
    <line x1="8" y1="16" x2="8" y2="16"></line>
    <line x1="16" y1="16" x2="16" y2="16"></line>
  </svg>
);
