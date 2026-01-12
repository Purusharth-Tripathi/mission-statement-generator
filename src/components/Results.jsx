import { useState } from 'react';

function Results({ statement, onRegenerate, onStartOver, isRegenerating }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(statement);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div className="animate-fade-in">
      <h2 className="text-3xl font-serif font-bold text-center mb-8 drop-shadow-lg" style={{ color: '#ffffff' }}>
        Your Mission Statement
      </h2>

      <div className="rounded-xl p-10 mb-6 shadow-2xl" style={{
        background: 'linear-gradient(135deg, rgba(45, 55, 72, 0.95) 0%, rgba(45, 55, 72, 0.9) 100%)',
        border: '3px solid rgba(255, 140, 0, 0.6)',
      }}>
        <div className="prose prose-lg max-w-none">
          <p className="text-2xl leading-relaxed font-serif italic drop-shadow" style={{ color: '#ffffff' }}>
            "{statement}"
          </p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={handleCopy}
          className="flex-1 font-semibold py-3 px-6 rounded-lg transition-all transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2 shadow-lg"
          style={{
            backgroundColor: 'rgba(45, 55, 72, 0.9)',
            border: '2px solid rgba(255, 140, 0, 0.5)',
            color: '#ffffff',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'rgba(45, 55, 72, 1)';
            e.currentTarget.style.borderColor = '#ff8c00';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'rgba(45, 55, 72, 0.9)';
            e.currentTarget.style.borderColor = 'rgba(255, 140, 0, 0.5)';
          }}
        >
          {copied ? (
            <>
              <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Copied!
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              Copy to Clipboard
            </>
          )}
        </button>

        <button
          onClick={onRegenerate}
          disabled={isRegenerating}
          className="flex-1 font-semibold py-3 px-6 rounded-lg transition-all transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2 shadow-lg"
          style={{
            backgroundColor: 'rgba(45, 55, 72, 0.9)',
            border: '2px solid rgba(255, 140, 0, 0.5)',
            color: '#ffffff',
          }}
          onMouseEnter={(e) => {
            if (!isRegenerating) {
              e.currentTarget.style.backgroundColor = 'rgba(45, 55, 72, 1)';
              e.currentTarget.style.borderColor = '#ff8c00';
            }
          }}
          onMouseLeave={(e) => {
            if (!isRegenerating) {
              e.currentTarget.style.backgroundColor = 'rgba(45, 55, 72, 0.9)';
              e.currentTarget.style.borderColor = 'rgba(255, 140, 0, 0.5)';
            }
          }}
        >
          {isRegenerating ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Regenerating...
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Regenerate
            </>
          )}
        </button>

        <button
          onClick={onStartOver}
          className="flex-1 font-bold py-3 px-6 rounded-lg transition-all transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2 shadow-lg"
          style={{
            backgroundColor: '#ff8c00',
            color: '#1a202c',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#e67e00';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#ff8c00';
          }}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Start Over
        </button>
      </div>

      <p className="mt-6 text-center text-sm" style={{ color: '#cbd5e0' }}>
        Not quite right? Try regenerating or start over with different inputs.
      </p>
    </div>
  );
}

export default Results;
