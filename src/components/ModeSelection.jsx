function ModeSelection({ onSelect }) {
  return (
    <div className="animate-fade-in">
      <h2 className="text-3xl font-serif font-bold text-center mb-8 drop-shadow-lg" style={{ color: '#ffffff' }}>
        Choose Your Mission Statement Type
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        <button
          onClick={() => onSelect('organization')}
          className="group rounded-xl p-8 text-left transition-all transform hover:scale-105 active:scale-95 shadow-xl hover:shadow-2xl"
          style={{
            backgroundColor: 'rgba(45, 55, 72, 0.9)',
            border: '3px solid rgba(255, 140, 0, 0.5)',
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
          <div className="mb-4">
            <svg className="w-12 h-12 drop-shadow-lg" style={{ color: '#ff8c00' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
          <h3 className="text-2xl font-serif font-bold mb-3 drop-shadow transition-colors" style={{ color: '#ff8c00' }}>
            Organization
          </h3>
          <p className="text-lg leading-relaxed" style={{ color: '#e2e8f0' }}>
            Create a mission statement for a company, nonprofit, or any standalone organization.
          </p>
        </button>

        <button
          onClick={() => onSelect('function')}
          className="group rounded-xl p-8 text-left transition-all transform hover:scale-105 active:scale-95 shadow-xl hover:shadow-2xl"
          style={{
            backgroundColor: 'rgba(45, 55, 72, 0.9)',
            border: '3px solid rgba(255, 140, 0, 0.5)',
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
          <div className="mb-4">
            <svg className="w-12 h-12 drop-shadow-lg" style={{ color: '#ff8c00' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <h3 className="text-2xl font-serif font-bold mb-3 drop-shadow transition-colors" style={{ color: '#ff8c00' }}>
            Corporate Function
          </h3>
          <p className="text-lg leading-relaxed" style={{ color: '#e2e8f0' }}>
            Create a mission statement for a department or team within a larger organization.
          </p>
        </button>
      </div>
    </div>
  );
}

export default ModeSelection;
