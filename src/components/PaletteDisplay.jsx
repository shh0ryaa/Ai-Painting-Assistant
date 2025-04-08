export default function PaletteControls({ 
    mode, 
    setMode, 
    fetchPalette, 
    loading, 
    savePalette 
  }) {
    return (
      <div className="flex flex-col items-center gap-4 mb-8">
        <div className="flex flex-wrap justify-center gap-2">
          {['monochrome', 'analogic', 'complement', 'triad', 'quad'].map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`px-4 py-2 rounded-full capitalize text-sm ${
                mode === m ? 'bg-indigo-600 text-white' : 'bg-gray-700 text-gray-300'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
        
        <div className="flex gap-4">
          <button 
            onClick={fetchPalette}
            disabled={loading}
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold shadow-lg transition-colors disabled:opacity-50"
          >
            {loading ? 'Generating...' : 'Get New Palette'}
          </button>
          
          <button 
            onClick={savePalette}
            className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-semibold shadow-lg transition-colors"
          >
            Save Palette
          </button>
        </div>
      </div>
    )
  }