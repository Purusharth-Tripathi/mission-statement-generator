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
        <h2 className="text-3xl font-serif font-bold drop-shadow-lg" style={{ color: '#ffffff' }}>
          {isOrganization ? 'Organization' : 'Corporate Function'} Mission Statement
        </h2>
        <button
          onClick={onBack}
          className="font-medium px-4 py-2 rounded-lg transition-colors"
          style={{ color: '#e2e8f0' }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = '#ff8c00';
            e.currentTarget.style.backgroundColor = 'rgba(45, 55, 72, 0.5)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = '#e2e8f0';
            e.currentTarget.style.backgroundColor = 'transparent';
          }}
        >
          ← Back
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="rounded-xl p-8 space-y-6 shadow-xl" style={{ backgroundColor: 'rgba(45, 55, 72, 0.95)', border: '3px solid rgba(255, 140, 0, 0.4)' }}>
          <div>
            <label htmlFor="purpose" className="block text-sm font-bold mb-2" style={{ color: '#f7fafc' }}>
              Purpose (Why) <span style={{ color: '#ff8c00' }}>*</span>
            </label>
            <textarea
              id="purpose"
              name="purpose"
              value={formData.purpose}
              onChange={handleChange}
              placeholder="Why does your organization/function exist? What problem are you solving?"
              className="w-full px-4 py-3 rounded-lg focus:outline-none transition-all resize-none"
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
              rows="3"
              required
            />
          </div>

          <div>
            <label htmlFor="coreActivity" className="block text-sm font-bold mb-2" style={{ color: '#f7fafc' }}>
              Core Activity (What) <span style={{ color: '#ff8c00' }}>*</span>
            </label>
            <textarea
              id="coreActivity"
              name="coreActivity"
              value={formData.coreActivity}
              onChange={handleChange}
              placeholder="What do you do? What are your primary activities?"
              className="w-full px-4 py-3 rounded-lg focus:outline-none transition-all resize-none"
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
              rows="3"
              required
            />
          </div>

          <div>
            <label htmlFor="beneficiaries" className="block text-sm font-bold mb-2" style={{ color: '#f7fafc' }}>
              Beneficiaries (Who) <span style={{ color: '#ff8c00' }}>*</span>
            </label>
            <textarea
              id="beneficiaries"
              name="beneficiaries"
              value={formData.beneficiaries}
              onChange={handleChange}
              placeholder="Who benefits from your work? Who do you serve?"
              className="w-full px-4 py-3 rounded-lg focus:outline-none transition-all resize-none"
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
              rows="3"
              required
            />
          </div>

          {!isOrganization && (
            <div>
              <label htmlFor="orgContribution" className="block text-sm font-bold mb-2" style={{ color: '#f7fafc' }}>
                Organizational Contribution <span style={{ color: '#ff8c00' }}>*</span>
              </label>
              <textarea
                id="orgContribution"
                name="orgContribution"
                value={formData.orgContribution}
                onChange={handleChange}
                placeholder="How does your function contribute to the overall organization?"
                className="w-full px-4 py-3 rounded-lg focus:outline-none transition-all resize-none"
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
                rows="3"
                required
              />
            </div>
          )}

          <div>
            <label htmlFor="approach" className="block text-sm font-bold mb-2" style={{ color: '#f7fafc' }}>
              Approach/Differentiator (How)
            </label>
            <textarea
              id="approach"
              name="approach"
              value={formData.approach}
              onChange={handleChange}
              placeholder="What makes your approach unique or different?"
              className="w-full px-4 py-3 rounded-lg focus:outline-none transition-all resize-none"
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
              rows="3"
            />
          </div>

          <div>
            <label htmlFor="scope" className="block text-sm font-bold mb-2" style={{ color: '#f7fafc' }}>
              Scope
            </label>
            <input
              type="text"
              id="scope"
              name="scope"
              value={formData.scope}
              onChange={handleChange}
              placeholder="e.g., Global, Regional, Local"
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
            />
          </div>

          {!isOrganization && (
            <div>
              <label htmlFor="stakeholders" className="block text-sm font-bold mb-2" style={{ color: '#f7fafc' }}>
                Key Stakeholders
              </label>
              <input
                type="text"
                id="stakeholders"
                name="stakeholders"
                value={formData.stakeholders}
                onChange={handleChange}
                placeholder="Who are your primary internal stakeholders?"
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
              />
            </div>
          )}
        </div>

        <div className="flex gap-4">
          <button
            type="submit"
            disabled={isGenerating}
            className="flex-1 font-bold py-4 px-6 rounded-lg transition-all transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-xl"
            style={{
              backgroundColor: '#ff8c00',
              color: '#1a202c',
            }}
            onMouseEnter={(e) => {
              if (!isGenerating) {
                e.currentTarget.style.backgroundColor = '#e67e00';
              }
            }}
            onMouseLeave={(e) => {
              if (!isGenerating) {
                e.currentTarget.style.backgroundColor = '#ff8c00';
              }
            }}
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
