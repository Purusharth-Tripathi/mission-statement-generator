import { useState } from 'react';
import ModeSelection from './components/ModeSelection';
import MissionForm from './components/MissionForm';
import Results from './components/Results';

function App() {
  const [mode, setMode] = useState(null); // 'organization' or 'function'
  const [missionStatement, setMissionStatement] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [formData, setFormData] = useState(null);

  const handleModeSelect = (selectedMode) => {
    setMode(selectedMode);
    setMissionStatement('');
  };

  const handleGenerate = async (data) => {
    setIsGenerating(true);
    setFormData(data);

    try {
      // Use relative URL in production, localhost in development
      const apiUrl = import.meta.env.PROD
        ? '/api/generate'
        : 'http://localhost:3500/api/generate';

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt: buildPrompt(data, mode)
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error('API Error:', errorData);
        throw new Error(`API Error: ${errorData.error?.message || 'Unknown error'}`);
      }

      const result = await response.json();
      console.log('Success! Generated mission statement');
      setMissionStatement(result.content[0].text);
    } catch (error) {
      console.error('Error generating mission statement:', error);
      alert(`Failed to generate mission statement: ${error.message}`);
    } finally {
      setIsGenerating(false);
    }
  };

  const buildPrompt = (data, mode) => {
    if (mode === 'organization') {
      return `Generate a clear, impactful mission statement for an organization based on the following information. The mission statement should be 1-3 sentences, avoid jargon and corporate speak, and focus on authentic purpose and impact.

Purpose (Why): ${data.purpose}
Core Activity (What): ${data.coreActivity}
Beneficiaries (Who): ${data.beneficiaries}
${data.approach ? `Approach/Differentiator (How): ${data.approach}` : ''}
${data.scope ? `Scope: ${data.scope}` : ''}

Create a mission statement that is inspiring, clear, and memorable. Avoid buzzwords like "leverage," "synergy," "best-in-class," etc. Focus on genuine impact and purpose.`;
    } else {
      return `Generate a clear, impactful mission statement for a corporate function/department based on the following information. The mission statement should be 1-3 sentences, avoid jargon and corporate speak, and focus on authentic purpose and impact.

Purpose (Why): ${data.purpose}
Core Activity (What): ${data.coreActivity}
Beneficiaries (Who): ${data.beneficiaries}
Organizational Contribution: ${data.orgContribution}
${data.approach ? `Approach/Differentiator (How): ${data.approach}` : ''}
${data.scope ? `Scope: ${data.scope}` : ''}
${data.stakeholders ? `Key Stakeholders: ${data.stakeholders}` : ''}

Create a mission statement that is clear, focused, and demonstrates value to the organization. Avoid buzzwords like "leverage," "synergy," "best-in-class," etc. Focus on genuine impact and contribution.`;
    }
  };

  const handleRegenerate = () => {
    if (formData) {
      handleGenerate(formData);
    }
  };

  const handleStartOver = () => {
    setMode(null);
    setMissionStatement('');
    setFormData(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-800 via-gray-850 to-gray-900" style={{ background: 'linear-gradient(135deg, #2d3748 0%, #1a202c 50%, #171923 100%)' }}>
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <header className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-4 drop-shadow-2xl" style={{ color: '#ff8c00' }}>
            Mission Statement Generator
          </h1>
          <p className="text-xl" style={{ color: '#e2e8f0' }}>
            Craft a clear, impactful mission statement powered by AI
          </p>
        </header>

        {!mode && !missionStatement && (
          <ModeSelection onSelect={handleModeSelect} />
        )}

        {mode && !missionStatement && (
          <MissionForm
            mode={mode}
            onGenerate={handleGenerate}
            isGenerating={isGenerating}
            onBack={() => setMode(null)}
          />
        )}

        {missionStatement && (
          <Results
            statement={missionStatement}
            onRegenerate={handleRegenerate}
            onStartOver={handleStartOver}
            isRegenerating={isGenerating}
          />
        )}
      </div>
    </div>
  );
}

export default App;
