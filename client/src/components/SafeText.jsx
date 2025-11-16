import { useState } from 'react';
import api from '../api/apiClient.js';

export default function SafeText() {
  const [text, setText] = useState('You fucking idiot, I hate you and everything you do is stupid!');
  const [mode, setMode] = useState('rewrite');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    setResult(null);
    try {
      const { data } = await api.post('/api/rewrite', { text, mode });
      
      // Parse rationale from response
      const lines = data.rewritten.split('\n');
      const rationaleIndex = lines.findIndex(l => l.trim().startsWith('*Rationale:'));
      
      let mainText = data.rewritten;
      let rationale = '';
      
      if (rationaleIndex >= 0) {
        mainText = lines.slice(0, rationaleIndex).join('\n').trim();
        rationale = lines.slice(rationaleIndex).join('\n').replace(/^\*Rationale:\s*/i, '').trim();
      }
      
      setResult({ ...data, mainText, rationale });
    } catch (e) {
      setError(e?.response?.data?.error || 'Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <form onSubmit={onSubmit} className="space-y-4">
        {/* Mode Selector */}
        <div className="flex items-center gap-3">
          <label className="text-sm font-medium text-[#1C1C1C]">Mode:</label>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setMode('rewrite')}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                mode === 'rewrite'
                  ? 'bg-[#FFB000] text-white'
                  : 'bg-[#EDEFF1] text-[#7C7C7C] hover:bg-[#DAE0E6]'
              }`}
            >
              Rewrite
            </button>
            <button
              type="button"
              onClick={() => setMode('filter')}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                mode === 'filter'
                  ? 'bg-[#FFB000] text-white'
                  : 'bg-[#EDEFF1] text-[#7C7C7C] hover:bg-[#DAE0E6]'
              }`}
            >
              Filter
            </button>
          </div>
        </div>

        {/* Text Input */}
        <div>
          <label className="block text-sm font-medium text-[#1C1C1C] mb-2">Your Text:</label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={5}
            className="w-full border border-[#EDEFF1] rounded bg-white p-3 text-sm focus:border-[#FFB000] focus:ring-1 focus:ring-[#FFB000] outline-none resize-none"
            placeholder="Enter text to rewrite or filter..."
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading || !text.trim()}
          className="btn-primary w-full flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Processing...
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              {mode === 'rewrite' ? 'Rewrite Text' : 'Filter Text'}
            </>
          )}
        </button>
      </form>

      {/* Error Message */}
      {error && (
        <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded flex items-start gap-2">
          <svg className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
          </svg>
          <p className="text-red-700 text-sm">{error}</p>
        </div>
      )}

      {/* Results */}
      {result && (
        <div className="mt-4 space-y-3">
          <div className="grid md:grid-cols-2 gap-3">
            {/* Original */}
            <div className="card-gray p-3">
              <h3 className="font-bold text-xs text-[#7C7C7C] mb-2 flex items-center gap-1.5">
                <span className="w-2 h-2 bg-[#FF8B35] rounded-full"></span>
                ORIGINAL
              </h3>
              <div className="text-sm text-[#1C1C1C] whitespace-pre-wrap leading-relaxed">
                {text}
              </div>
            </div>

            {/* Rewritten */}
            <div className="bg-green-50 rounded border border-green-200 p-3">
              <h3 className="font-bold text-xs text-green-700 mb-2 flex items-center gap-1.5">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                REWRITTEN
              </h3>
              <div className="text-sm text-[#1C1C1C] whitespace-pre-wrap leading-relaxed">
                {result.mainText}
              </div>
            </div>
          </div>

          {/* Rationale */}
          {result.rationale && (
            <div className="bg-[#FFB000]/5 rounded border border-[#FFB000]/20 p-3">
              <h3 className="font-bold text-xs text-[#FFB000] mb-2 flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
                WHY WAS THIS CHANGED?
              </h3>
              <p className="text-sm text-[#7C7C7C] leading-relaxed">
                {result.rationale}
              </p>
            </div>
          )}

          {/* Moderation Info */}
          {(result.moderation?.preFlag || result.moderation?.postFlag) && (
            <div className="p-2.5 bg-yellow-50 border border-yellow-200 rounded text-xs text-yellow-800 flex items-center gap-2">
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              <strong>Moderation Alert:</strong> Content flagged for review
            </div>
          )}
        </div>
      )}
    </div>
  );
}
