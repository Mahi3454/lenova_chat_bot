import { useState, useCallback, useEffect } from 'react';

// Pre-defined knowledge base for the Lenovo GenAI Summit 2026
const KNOWLEDGE_BASE = {
  greetings: {
    concierge: "Hello! Welcome to the Lenovo GenAI & Prompt Engineering Summit 2026. I am your Event Concierge. How can I assist you with your schedule, registration, or logistics today? 😊",
    tech: "System online. Lenovo GenAI Tech Bot ready. Ask me anything about our technical tracks, LLM sessions, AI PC hardware configurations, or prompt benchmarks. 🤖",
    hackathon: "Hey there, hacker! 🚀 Lenovo Prompt Arena Bot here. Ready to guide you through registration, challenge rules, team building, or the Prompt Engineering Arena. Let's build something awesome!"
  },
  schedule: {
    concierge: "Here is the highlights overview of the Summit:\n\n**Day 1 (July 15): Keynotes & Core Tech**\n* 09:00 AM - Opening Keynote: The Future of Edge AI on Lenovo Hardware\n* 11:30 AM - Prompt Engineering 101: Crafting High-Performance LLM Inputs\n* 02:00 PM - Panel: Security & Safety in Enterprise GenAI\n\n**Day 2 (July 16): Hackathon & Workshops**\n* 09:30 AM - Workshop: Local LLM Execution on Lenovo ThinkStation PX\n* 01:00 PM - Lenovo Prompt Arena Hackathon Kick-off!\n* 05:00 PM - Project Demos & Closing Ceremony\n\nWhich session would you like more details about?",
    tech: "Technical tracks are segmented by local inference and prompt optimization benchmarks:\n\n* **Local execution**: Check the *ThinkStation PX workshop* (Day 2, 9:30 AM) focusing on quantizing 70B parameter models down to 4-bit using Intel Xeon Scalable processors.\n* **Prompt optimization**: Don't miss *Prompt Engineering 101* (Day 1, 11:30 AM) discussing context-window optimization and few-shot calibration techniques.",
    hackathon: "The hackathon schedule is optimized for rapid prototyping:\n\n* **Day 2, 01:00 PM**: Hackathon Kick-off & Team Formations. You'll get access to the Lenovo AI Studio environment.\n* **Day 2, 01:30 PM - 04:30 PM**: Main Coding & Prompt Arena Hackathon.\n* **Day 2, 04:30 PM**: Pitch Submissions.\n* **Day 2, 05:00 PM**: Winners announced at the Closing Ceremony. Prizes include Lenovo ThinkPad P1 Gen 9 workstations!"
  },
  speakers: {
    concierge: "We have an incredible speaker lineup this year:\n\n* **Dr. Aris Thorne**: Chief AI Scientist at Lenovo Research. Speaking on *'The Future of Edge AI'*\n* **Sarah Chen**: Founder of PromptLab. Hosting the *'Prompt Engineering 101'* session.\n* **Marcus Vance**: Principal Systems Engineer at Intel. Speaking on *'Optimizing Local LLM Workloads'*\n\nSelect the 'Speakers' tab in the dashboard for full profiles!",
    tech: "Our speakers are leading experts in systems engineering and LLM development:\n\n* **Dr. Aris Thorne** is presenting Lenovo's new Hybrid AI architecture, running local agents seamlessly combined with cloud orchestration.\n* **Sarah Chen** will analyze performance gains from structured JSON schemas vs. raw text responses.\n* **Marcus Vance** will demonstrate optimization loops utilizing OpenVINO to run real-time inference.",
    hackathon: "You'll have access to world-class mentors during the hackathon! Dr. Aris Thorne and Sarah Chen will both serve as judges for the Hackathon Arena. Be sure to design your prompts with tight constraints to score high on their rubric."
  },
  venue: {
    concierge: "The Lenovo GenAI Summit 2026 is a **hybrid event**:\n\n* **In-Person**: The main events take place at the Lenovo Global HQ Campus, Building 1 Auditorium, Morrisville, North Carolina.\n* **Virtual**: Live streams and collaborative channels are hosted inside our Lenovo Virtual Summit portal.\n\nRegistration grants access to both options!",
    tech: "In-person attendees can access the **Lenovo Demo Lab** at the Morrisville campus to try out local LLM acceleration on ThinkPad P1 laptops and ThinkStation PX rigs. Virtual attendees will have remote sandbox credits.",
    hackathon: "The hackathon takes place both physically at the Morrisville campus (Collaboration Hub) and online via Discord. Local and remote participants compete on the exact same leaderboard!"
  },
  hackathon: {
    concierge: "The **Lenovo Prompt Arena Hackathon** is a core highlight! Participants compete to solve challenging prompt engineering constraints. Registration is open to all ticket holders. Teams of up to 4 can register.",
    tech: "The Hackathon challenges test your optimization capabilities: you must prompt local models (like Llama-3-8B and Mistral-7B) to complete complex extractions, formatting, and classification tasks with minimal tokens, high accuracy, and strict output constraints.",
    hackathon: "The registration is open NOW! You can compete individually or in teams of up to 4. Head over to the **Prompt Engineering Arena** tab on the right panel to practice! You will write prompts to pass unit tests. Top developers on the leaderboard will win Lenovo ThinkPad AI PCs!"
  },
  lenovo: {
    concierge: "Lenovo is proud to host this summit. We are showcasing our AI PC portfolio, including the new ThinkPad Copilot+ PCs and Lenovo AI Now, our localized personal AI assistant.",
    tech: "Our technology stack focus is hardware-accelerated local AI. We're showcasing NPU-accelerated workflows on Snapdragon X Elite and Intel Core Ultra platforms, delivering up to 45 TOPS of AI processing capability without cloud latency.",
    hackathon: "Lenovo is supplying all hackathon participants with remote compute clusters consisting of Nvidia H100s, plus on-site ThinkPad workstations equipped with RTX Ada generation GPUs."
  },
  fallback: {
    concierge: "I want to make sure you get the right information! Could you clarify if you're looking for schedule details, speaker profiles, venue logistics, or hackathon registration? You can also click any of the quick suggestion chips below.",
    tech: "Query parameter unrecognized. Please specify a category:\n\n1. Technical Agenda & Sessions\n2. Speaker Details & Research Topics\n3. Local AI hardware specs (ThinkPads, NPUs)\n4. Prompt Engineering Arena guidelines",
    hackathon: "Not sure what you mean, buddy! Let's stay focused on winning the Hackathon. Ask me about the registration link, team sizes, deadlines, prizes, or how to play the Prompt Arena challenge!"
  }
};

export default function useChatbot() {
  const [personality, setPersonality] = useState('concierge');
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);

  // Set initial welcome message when personality changes
  useEffect(() => {
    let welcomeText = KNOWLEDGE_BASE.greetings.concierge;
    if (personality === 'tech') welcomeText = KNOWLEDGE_BASE.greetings.tech;
    if (personality === 'hackathon') welcomeText = KNOWLEDGE_BASE.greetings.hackathon;

    setMessages([
      {
        id: 'welcome',
        sender: 'bot',
        text: welcomeText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  }, [personality]);

  const sendMessage = useCallback((text) => {
    if (!text.trim()) return;

    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text,
      timestamp
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    // Simulate natural AI thinking delay
    setTimeout(() => {
      const lowerText = text.toLowerCase();
      let responseCategory = 'fallback';

      if (lowerText.includes('hello') || lowerText.includes('hi ') || lowerText.includes('hey') || lowerText.includes('greetings')) {
        responseCategory = 'greetings';
      } else if (lowerText.includes('schedule') || lowerText.includes('agenda') || lowerText.includes('time') || lowerText.includes('program') || lowerText.includes('when')) {
        responseCategory = 'schedule';
      } else if (lowerText.includes('speaker') || lowerText.includes('who is speaking') || lowerText.includes('aris') || lowerText.includes('chen') || lowerText.includes('vance')) {
        responseCategory = 'speakers';
      } else if (lowerText.includes('venue') || lowerText.includes('where') || lowerText.includes('location') || lowerText.includes('address') || lowerText.includes('virtual')) {
        responseCategory = 'venue';
      } else if (lowerText.includes('hackathon') || lowerText.includes('arena') || lowerText.includes('challenge') || lowerText.includes('prize') || lowerText.includes('compete') || lowerText.includes('register')) {
        responseCategory = 'hackathon';
      } else if (lowerText.includes('lenovo') || lowerText.includes('hardware') || lowerText.includes('thinkpad') || lowerText.includes('thinkstation') || lowerText.includes('npu')) {
        responseCategory = 'lenovo';
      }

      const botText = KNOWLEDGE_BASE[responseCategory][personality];

      const botMsg = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: botText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 900);
  }, [personality]);

  return {
    personality,
    setPersonality,
    messages,
    isTyping,
    sendMessage
  };
}
