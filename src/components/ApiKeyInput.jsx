import { useState } from 'react';

function ApiKeyInput({ onSubmit }) {
  const [key, setKey] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (key.trim()) {
      onSubmit(key.trim());
    }
  };

  return (
    <div className="w-full max-w-md animate-fade-in">
      <div className="rounded-xl p-8 shadow-2xl" style={{
        backgroundColor: 'rgba(45, 55, 72, 0.95)',
        border: '3px solid rgba(255, 140, 0, 0.4)',
      }}>
        <div className="text-center mb-6">
          <h2 className="text-3xl font-serif font-bold mb-2 drop-shadow-lg" style={{ color: '#ff8c00' }}>
            Welcome
          </h2>
          <p style={{ color: '#e2e8f0' }}>
            Enter your Anthropic API key to get started
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label htmlFor="apiKey" className="block text-sm font-bold mb-2" style={{ color: '#f7fafc' }}>
              API Key
            </label>
            <input
              type="password"
              id="apiKey"
              value={key}
              onChange={(e) => setKey(e.target.value)}
              placeholder="sk-ant-..."
              className="w-full px-4 py-3 rounded-lg focus:outline-none transition-all"
              style={{
                backgroundColor: '#1a202c',
                border: '2px solid #4a5568',
                color: '#ffffff',
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = '#ff8c00';
                e.currentTarget.style.boxShadow = '0 0 0 3px rgba(255, 140, 0, 0.2)';
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = '#4a5568';
                e.currentTarget.style.boxShadow = 'none';
              }}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full font-bold py-3 px-6 rounded-lg transition-all transform hover:scale-105 active:scale-95 shadow-lg"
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
            Continue
          </button>
        </form>

        <p className="mt-6 text-xs text-center" style={{ color: '#cbd5e0' }}>
          Your API key is stored securely in your browser and never sent to any server except Anthropic's API.
        </p>
      </div>
    </div>
  );
}

export default ApiKeyInput;
