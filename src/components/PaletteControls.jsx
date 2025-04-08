const modeStyles = {
    monochrome: 'from-blue-500 to-blue-700',
    analogic: 'from-purple-500 to-pink-600',
    complement: 'from-orange-500 to-red-600',
    triad: 'from-green-500 to-teal-600',
    quad: 'from-yellow-400 to-amber-600'
  };
  
  export default function PaletteControls({ 
    mode, 
    setMode, 
    fetchPalette, 
    loading, 
    savePalette,
    setSavedPalettes 
  }) {
    const modeLabels = {
      monochrome: 'Single Hue',
      analogic: 'Analogous',
      complement: 'Complementary',
      triad: 'Triadic',
      quad: 'Tetradic'
    };
  
    const clearAllPalettes = () => {
      localStorage.removeItem('savedPalettes');
      setSavedPalettes([]);
    };
  
    return (
      <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-sm border border-gray-100 mb-10">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Color Harmony
        </h2>
        
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {Object.keys(modeLabels).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`px-5 py-2.5 rounded-full font-medium text-sm transition-all ${
                mode === m 
                  ? `bg-gradient-to-r ${modeStyles[m]} text-white shadow-md`
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {modeLabels[m]}
            </button>
          ))}
        </div>
  
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={fetchPalette}
            disabled={loading}
            className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-xl font-semibold shadow-lg transition-all flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Generating...
              </>
            ) : (
              'Generate New Palette'
            )}
          </button>
          
          <button 
            onClick={savePalette}
            className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white rounded-xl font-semibold shadow-lg transition-all flex items-center justify-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
            </svg>
            Save Palette
          </button>
          
          <button 
            onClick={clearAllPalettes}
            className="px-6 py-3 bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 text-white rounded-xl font-medium shadow-lg transition-all flex items-center justify-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            Clear All
          </button>
        </div>
      </div>
    );
  }