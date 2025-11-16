import { useEffect, useRef, useState } from 'react';
import api from '../api/apiClient.js';

export default function Companion() {
  const [mood, setMood] = useState('empathy');
  const [input, setInput] = useState('');
  const [msgs, setMsgs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const scrollerRef = useRef(null);

  useEffect(() => {
    scrollerRef.current?.scrollTo(0, scrollerRef.current.scrollHeight);
  }, [msgs]);

  const send = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    setError('');
    setLoading(true);
    const userMsg = { sender: 'user', text: input };
    setMsgs((m) => [...m, userMsg]);
    setInput('');

    try {
      const { data } = await api.post('/api/chat', { message: input, mood });
      
      if (data.crisis) {
        setMsgs((m) => [...m, { sender: 'system', text: data.message, crisis: true }]);
        setMsgs((m) => [
          ...m,
          {
            sender: 'system',
            text: `**Crisis Resources:**\n${data.resources.map((r) => `• ${r.name}${r.phone ? ` - ${r.phone}` : ''}${r.url ? ` (${r.url})` : ''}${r.note ? ` - ${r.note}` : ''}`).join('\n')}`,
            crisis: true
          }
        ]);
      } else {
        setMsgs((m) => [...m, { sender: 'ai', text: data.reply }]);
      }
    } catch (e) {
      setError(e?.response?.data?.error || 'Network error.');
    } finally {
      setLoading(false);
    }
  };

  const quickAction = (text) => {
    setInput(text);
  };

  return (
    <div>
      {/* Mood Selector */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-[#1C1C1C] mb-2">Select Mood:</label>
        <div className="flex flex-wrap gap-2">
          {[
            { value: 'empathy', label: 'Empathy', icon: '💙' },
            { value: 'mindfulness', label: 'Mindfulness', icon: '🧘' },
            { value: 'motivation', label: 'Motivation', icon: '⚡' }
          ].map((m) => (
            <button
              key={m.value}
              type="button"
              onClick={() => setMood(m.value)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-2 ${
                mood === m.value
                  ? 'bg-[#FFB000] text-white'
                  : 'bg-[#EDEFF1] text-[#7C7C7C] hover:bg-[#DAE0E6]'
              }`}
            >
              <span>{m.icon}</span>
              <span>{m.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Chat Messages - Reddit Comment Style */}
      <div
        ref={scrollerRef}
        className="h-80 overflow-auto border border-[#EDEFF1] rounded bg-white p-3 mb-4 space-y-2"
      >
        {msgs.length === 0 && (
          <div className="h-full flex items-center justify-center text-[#7C7C7C] text-sm">
            <div className="text-center space-y-2">
              <svg className="w-12 h-12 mx-auto text-[#EDEFF1]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              <p>Start a conversation...</p>
            </div>
          </div>
        )}
        {msgs.map((m, i) => (
          <div key={i} className="space-y-1">
            {/* User/AI header */}
            <div className="flex items-center gap-2 text-xs">
              {m.sender === 'user' ? (
                <>
                  <div className="avatar-sm">U</div>
                  <span className="font-bold text-[#1C1C1C]">You</span>
                </>
              ) : m.crisis ? (
                <>
                  <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold">!</div>
                  <span className="font-bold text-red-600">Crisis Support</span>
                </>
              ) : (
                <>
                  <div className="w-6 h-6 bg-[#FFB000] rounded-full flex items-center justify-center text-white text-xs font-bold">AI</div>
                  <span className="font-bold text-[#FFB000]">AI Companion</span>
                </>
              )}
            </div>
            {/* Comment bubble */}
            <div
              className={`pl-8 pr-3 py-2 rounded text-sm ${
                m.crisis
                  ? 'bg-red-50 border-l-2 border-red-500 text-red-900'
                  : 'text-[#1C1C1C]'
              }`}
            >
              <p className="leading-relaxed whitespace-pre-wrap">{m.text}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Error Message */}
      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Input Form */}
      <form onSubmit={send} className="flex gap-2 mb-4">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Share what's on your mind..."
          className="flex-1 border border-[#EDEFF1] rounded px-3 py-2 text-sm focus:border-[#FFB000] focus:ring-1 focus:ring-[#FFB000] outline-none"
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="btn-secondary"
        >
          {loading ? (
            <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
          ) : (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          )}
        </button>
      </form>

      {/* Quick Actions */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => quickAction("I'm feeling stressed about school.")}
          className="text-xs px-3 py-1.5 bg-[#EDEFF1] text-[#7C7C7C] rounded-full hover:bg-[#DAE0E6] transition-colors font-medium"
        >
          💙 Feeling stressed
        </button>
        <button
          type="button"
          onClick={() => quickAction("Can you help me with a mindfulness exercise?")}
          className="text-xs px-3 py-1.5 bg-[#EDEFF1] text-[#7C7C7C] rounded-full hover:bg-[#DAE0E6] transition-colors font-medium"
        >
          🧘 Need mindfulness
        </button>
        <button
          type="button"
          onClick={() => quickAction("I need some motivation today.")}
          className="text-xs px-3 py-1.5 bg-[#EDEFF1] text-[#7C7C7C] rounded-full hover:bg-[#DAE0E6] transition-colors font-medium"
        >
          ⚡ Need motivation
        </button>
      </div>
    </div>
  );
}
