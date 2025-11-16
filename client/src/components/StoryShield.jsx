import { useState } from 'react';
import api from '../api/apiClient.js';

export default function StoryShield() {
  const [theme, setTheme] = useState('cyberbullying');
  const [node, setNode] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [history, setHistory] = useState([]);
  const [storyId, setStoryId] = useState(null);
  const [selectedChoice, setSelectedChoice] = useState(null);

  const genRoot = async () => {
    setError('');
    setLoading(true);
    setHistory([]);
    setStoryId(null);
    setSelectedChoice(null);
    try {
      const { data } = await api.post('/api/story', { theme });
      setNode(data);
      setStoryId(data.storyId);
      setHistory([{ nodeText: data.nodeText, choice: null, nodeNumber: 1 }]);
    } catch (e) {
      setError(e?.response?.data?.error || 'Network error.');
    } finally {
      setLoading(false);
    }
  };

  const choose = async (choice) => {
    setError('');
    setLoading(true);
    setSelectedChoice(choice);
    
    // Wait a moment to show the choice selection
    await new Promise(resolve => setTimeout(resolve, 800));
    
    try {
      const { data } = await api.post('/api/story', { 
        theme, 
        nodeId: node.nodeId, 
        choiceId: choice.id,
        storyId: storyId || node.storyId
      });
      setNode(data);
      setStoryId(data.storyId);
      setHistory((h) => [...h, { 
        nodeText: data.nodeText, 
        choice: choice.text,
        consequence: choice.consequence,
        note: choice.note,
        nodeNumber: data.progress?.current || h.length + 1
      }]);
      setSelectedChoice(null);
    } catch (e) {
      setError(e?.response?.data?.error || 'Network error.');
      setSelectedChoice(null);
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setNode(null);
    setHistory([]);
    setStoryId(null);
    setSelectedChoice(null);
    setError('');
  };

  const isEnding = node?.progress?.ending || node?.choices?.[0]?.id === 'end';

  return (
    <div>
      {/* Theme Input */}
      {!node && (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#1C1C1C] mb-2">Story Theme:</label>
            <div className="flex flex-wrap gap-2 mb-3">
              {['cyberbullying', 'privacy protection', 'stranger danger', 'password security', 'online harassment'].map(t => (
                <button
                  key={t}
                  onClick={() => setTheme(t)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                    theme === t 
                      ? 'bg-[#FFB000] text-white' 
                      : 'bg-[#EDEFF1] text-[#7C7C7C] hover:bg-[#DAE0E6]'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            <input
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              placeholder="Or enter your own theme..."
              className="w-full border border-[#EDEFF1] rounded px-3 py-2 text-sm focus:border-[#FFB000] focus:ring-1 focus:ring-[#FFB000] outline-none"
            />
          </div>
          <button
            onClick={genRoot}
            disabled={loading || !theme.trim()}
            className="btn-primary w-full flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Generating Story...
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
                Start Story
              </>
            )}
          </button>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded flex items-start gap-2">
          <svg className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
          </svg>
          <p className="text-red-700 text-sm">{error}</p>
        </div>
      )}

      {/* Story Display */}
      {node && (
        <div className="space-y-4">
          {/* Story Progress Bar */}
          <div className="flex items-center justify-between bg-[#FF4500]/5 p-3 rounded border border-[#FF4500]/20">
            <div className="flex items-center gap-2">
              <div className="text-sm">
                <span className="font-bold text-[#FF4500]">Chapter {node.progress?.current || history.length}</span>
                <span className="text-[#7C7C7C]"> of {node.progress?.total || '3-10'}</span>
              </div>
              {node.progress?.ending && (
                <span className="px-2 py-0.5 bg-green-500 text-white text-xs font-bold rounded-full">
                  🎉 ENDING
                </span>
              )}
            </div>
            <button
              onClick={reset}
              className="text-xs text-[#7C7C7C] hover:text-[#1C1C1C] flex items-center gap-1 px-2 py-1 rounded hover:bg-[#EDEFF1] transition-all"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              New Story
            </button>
          </div>

          {/* Show last choice consequence if available */}
          {history.length > 1 && history[history.length - 1].consequence && (
            <div className="bg-[#FFB000]/10 border border-[#FFB000]/30 rounded p-3">
              <div className="flex items-start gap-2">
                <div className="w-6 h-6 bg-[#FFB000] rounded flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="text-xs font-bold text-[#FFB000] mb-1">CONSEQUENCE:</p>
                  <p className="text-sm text-[#1C1C1C]">{history[history.length - 1].consequence}</p>
                  {history[history.length - 1].note && (
                    <p className="text-xs text-[#7C7C7C] mt-2">💡 {history[history.length - 1].note}</p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Current Node - Reddit Post Style */}
          <div className="reddit-card p-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-[#FF4500] to-[#FFB000] rounded flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <p className="text-sm text-[#1C1C1C] leading-relaxed flex-1">{node.nodeText}</p>
            </div>
          </div>

          {/* Choices */}
          {!isEnding ? (
            <div>
              <p className="text-xs font-bold text-[#1C1C1C] mb-2 flex items-center gap-1.5">
                <svg className="w-4 h-4 text-[#FFB000]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                </svg>
                WHAT WILL YOU DO?
              </p>
              <div className="grid gap-2">
                {(node.choices || []).map((c, idx) => (
                  <button
                    key={c.id}
                    onClick={() => choose(c)}
                    disabled={loading}
                    className={`p-3 rounded text-left border transition-all disabled:opacity-50 disabled:cursor-not-allowed ${
                      selectedChoice?.id === c.id
                        ? 'border-green-400 bg-green-50 ring-1 ring-green-200'
                        : 'border-[#EDEFF1] bg-white hover:bg-[#F6F7F8] hover:border-[#DAE0E6]'
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      <div
                        className={`w-6 h-6 rounded flex items-center justify-center flex-shrink-0 text-white text-xs font-bold ${
                          selectedChoice?.id === c.id
                            ? 'bg-green-500'
                            : 'bg-[#FF4500]'
                        }`}
                      >
                        {selectedChoice?.id === c.id ? '✓' : String.fromCharCode(65 + idx)}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-[#1C1C1C] font-medium">{c.text}</p>
                        {c.consequence && (
                          <p className="text-xs text-[#7C7C7C] mt-1">→ {c.consequence}</p>
                        )}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="bg-green-50 border border-green-200 rounded p-5 text-center">
              <div className="text-4xl mb-2">🎉</div>
              <h3 className="text-base font-bold text-[#1C1C1C] mb-2">Story Complete!</h3>
              <p className="text-sm text-[#7C7C7C] mb-4">You've completed this safety story. Great job making thoughtful choices!</p>
              <button
                onClick={reset}
                className="reddit-btn-primary"
              >
                Start New Story
              </button>
            </div>
          )}

          {/* Story History */}
          {history.length > 1 && !isEnding && (
            <details className="reddit-card-gray p-3">
              <summary className="text-xs font-bold text-[#1C1C1C] cursor-pointer hover:text-[#FF4500] flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                  <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
                </svg>
                YOUR JOURNEY ({history.length - 1} choice{history.length > 2 ? 's' : ''} made)
              </summary>
              <div className="mt-3 space-y-2">
                {history.slice(0, -1).map((h, i) => (
                  <div key={i} className="bg-white rounded p-2 border border-[#EDEFF1]">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2 py-0.5 bg-[#FF4500] text-white text-xs font-bold rounded">
                        {i + 1}
                      </span>
                      {h.choice && (
                        <span className="text-xs font-medium text-[#1C1C1C]">→ {h.choice}</span>
                      )}
                    </div>
                    {h.consequence && (
                      <p className="text-xs text-[#7C7C7C] mb-1">
                        <strong>Result:</strong> {h.consequence}
                      </p>
                    )}
                    {h.note && (
                      <p className="text-xs text-[#FFB000]">
                        💡 {h.note}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </details>
          )}
        </div>
      )}
    </div>
  );
}
