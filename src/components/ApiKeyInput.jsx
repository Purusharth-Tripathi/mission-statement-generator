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
      <div className="bg-gray-800/50 backdrop-blur-sm border border-gold/20 rounded-lg p-8 shadow-2xl">
        <div className="text-center mb-6">
          <h2 className="text-3xl font-serif font-bold text-gold mb-2">
            Welcome
          </h2>
          <p className="text-gray-400">
            Enter your Anthropic API key to get started
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label htmlFor="apiKey" className="block text-sm font-medium text-gray-300 mb-2">
              API Key
            </label>
            <input
              type="password"
              id="apiKey"
              value={key}
              onChange={(e) => setKey(e.target.value)}
              placeholder="sk-ant-..."
              className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gold hover:bg-gold-dark text-gray-900 font-semibold py-3 px-6 rounded-lg transition-all transform hover:scale-105 active:scale-95"
          >
            Continue
          </button>
        </form>

        <p className="mt-6 text-xs text-gray-500 text-center">
          Your API key is stored securely in your browser and never sent to any server except Anthropic's API.
        </p>
      </div>
    </div>
  );
}

export default ApiKeyInput;
