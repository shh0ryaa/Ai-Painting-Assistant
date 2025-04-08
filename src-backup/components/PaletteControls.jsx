export default function PaletteControls({ 
    mode, 
    setMode, 
    fetchPalette, 
    loading, 
    savePalette 
  }) {
    const modeLabels = {
      monochrome: 'Single Hue',
      analogic: 'Analogous',
      complement: 'Complementary',
      triad: 'Triadic',
      quad: 'Tetradic'
    }
  
    return (
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-sm mb-10">
        <div className="flex flex-col items-center gap-6">
          <div className="w-full">
            <h3 className="text-lg font-semibold text-gray-700 mb-3">Color Harmony</h3>
            <div className="flex flex-wrap justify-center gap-2">
              {Object.keys(modeLabels).map((m) => (
                <button
                  key={m}
                  onClick={() => setMode(m)}
                  className={`px-4 py-2 rounded-full capitalize text-sm transition-all ${
                    mode === m 
                      ? 'bg-indigo-600 text-white shadow-md' 
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {modeLabels[m]}
                </button>
              ))}
            </div>
          </div>
          
          <div className="flex gap-4">
            <button 
              onClick={fetchPalette}
              disabled={loading}
              className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-lg font-semibold shadow-lg transition-all disabled:opacity-50 flex items-center gap-2"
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
              className="px-6 py-3 bg-white border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-50 rounded-lg font-semibold shadow-lg transition-all flex items-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
              </svg>
              Save Palette
            </button>
          </div>
        </div>
      </div>
    )
  }