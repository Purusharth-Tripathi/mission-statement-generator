import { useState } from 'react';

function MissionForm({ mode, onGenerate, isGenerating, onBack }) {
  const [formData, setFormData] = useState({
    purpose: '',
    coreActivity: '',
    beneficiaries: '',
    approach: '',
    scope: '',
    orgContribution: '',
    stakeholders: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onGenerate(formData);
  };

  const isOrganization = mode === 'organization';

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-serif font-bold text-white">
          {isOrganization ? 'Organization' : 'Corporate Function'} Mission Statement
        </h2>
        <button
          onClick={onBack}
          className="text-gray-400 hover:text-gold transition-colors"
        >
          ← Back
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-gray-800/50 backdrop-blur-sm border border-gold/20 rounded-lg p-6 space-y-6">
          <div>
            <label htmlFor="purpose" className="block text-sm font-medium text-gray-300 mb-2">
              Purpose (Why) <span className="text-gold">*</span>
            </label>
            <textarea
              id="purpose"
              name="purpose"
              value={formData.purpose}
              onChange={handleChange}
              placeholder="Why does your organization/function exist? What problem are you solving?"
              className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all resize-none"
              rows="3"
              required
            />
          </div>

          <div>
            <label htmlFor="coreActivity" className="block text-sm font-medium text-gray-300 mb-2">
              Core Activity (What) <span className="text-gold">*</span>
            </label>
            <textarea
              id="coreActivity"
              name="coreActivity"
              value={formData.coreActivity}
              onChange={handleChange}
              placeholder="What do you do? What are your primary activities?"
              className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all resize-none"
              rows="3"
              required
            />
          </div>

          <div>
            <label htmlFor="beneficiaries" className="block text-sm font-medium text-gray-300 mb-2">
              Beneficiaries (Who) <span className="text-gold">*</span>
            </label>
            <textarea
              id="beneficiaries"
              name="beneficiaries"
              value={formData.beneficiaries}
              onChange={handleChange}
              placeholder="Who benefits from your work? Who do you serve?"
              className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all resize-none"
              rows="3"
              required
            />
          </div>

          {!isOrganization && (
            <div>
              <label htmlFor="orgContribution" className="block text-sm font-medium text-gray-300 mb-2">
                Organizational Contribution <span className="text-gold">*</span>
              </label>
              <textarea
                id="orgContribution"
                name="orgContribution"
                value={formData.orgContribution}
                onChange={handleChange}
                placeholder="How does your function contribute to the overall organization?"
                className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all resize-none"
                rows="3"
                required
              />
            </div>
          )}

          <div>
            <label htmlFor="approach" className="block text-sm font-medium text-gray-300 mb-2">
              Approach/Differentiator (How)
            </label>
            <textarea
              id="approach"
              name="approach"
              value={formData.approach}
              onChange={handleChange}
              placeholder="What makes your approach unique or different?"
              className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all resize-none"
              rows="3"
            />
          </div>

          <div>
            <label htmlFor="scope" className="block text-sm font-medium text-gray-300 mb-2">
              Scope
            </label>
            <input
              type="text"
              id="scope"
              name="scope"
              value={formData.scope}
              onChange={handleChange}
              placeholder="e.g., Global, Regional, Local"
              className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all"
            />
          </div>

          {!isOrganization && (
            <div>
              <label htmlFor="stakeholders" className="block text-sm font-medium text-gray-300 mb-2">
                Key Stakeholders
              </label>
              <input
                type="text"
                id="stakeholders"
                name="stakeholders"
                value={formData.stakeholders}
                onChange={handleChange}
                placeholder="Who are your primary internal stakeholders?"
                className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all"
              />
            </div>
          )}
        </div>

        <div className="flex gap-4">
          <button
            type="submit"
            disabled={isGenerating}
            className="flex-1 bg-gold hover:bg-gold-dark text-gray-900 font-semibold py-3 px-6 rounded-lg transition-all transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {isGenerating ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-gray-900" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Generating...
              </span>
            ) : (
              'Generate Mission Statement'
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

export default MissionForm;
