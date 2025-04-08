import { useState, useEffect } from 'react'
import ColorCard from './components/ColorCard'
import PaletteControls from './components/PaletteControls'

export default function App() {
  const [colors, setColors] = useState([])
  const [mode, setMode] = useState('analogic')
  const [loading, setLoading] = useState(false)
  const [savedPalettes, setSavedPalettes] = useState([])

  const generateRandomHex = () => {
    return Math.floor(Math.random()*16777215).toString(16).padStart(6, '0')
  }

  const fetchPalette = async () => {
    setLoading(true)
    try {
      const response = await fetch(
        `https://www.thecolorapi.com/scheme?hex=${generateRandomHex()}&mode=${mode}&count=5`
      )
      const data = await response.json()
      
      if (data.colors?.length > 0) {
        setColors(data.colors.map(color => color.hex.value))
      }
    } catch (error) {
      console.error("Error:", error)
    } finally {
      setLoading(false)
    }
  }

  const savePalette = () => {
    const newSaved = [...savedPalettes, { 
      colors, 
      date: new Date().toISOString(),
      mode 
    }]
    setSavedPalettes(newSaved)
    localStorage.setItem('savedPalettes', JSON.stringify(newSaved))
  }

  useEffect(() => {
    const saved = localStorage.getItem('savedPalettes')
    if (saved) setSavedPalettes(JSON.parse(saved))
    fetchPalette()
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-3">
            AI Painting Assistant
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Generate beautiful color palettes powered by AI. Click any color to copy its value.
          </p>
        </header>
        
        <PaletteControls 
          mode={mode}
          setMode={setMode}
          fetchPalette={fetchPalette}
          loading={loading}
          savePalette={savePalette}
        />
        
        {colors.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-16">
            {colors.map((color, index) => (
              <ColorCard key={index} color={color} index={index} />
            ))}
          </div>
        )}
        
        {savedPalettes.length > 0 && (
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-sm">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Saved Palettes
            </h2>
            <div className="grid grid-cols-1 gap-6">
              {savedPalettes.slice().reverse().map((palette, i) => (
                <div key={i} className="border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm font-medium">
                      {palette.mode}
                    </span>
                    <span className="text-gray-500 text-sm">
                      {new Date(palette.date).toLocaleString()}
                    </span>
                  </div>
                  <div className="grid grid-cols-5 gap-2">
                    {palette.colors.map((color, j) => (
                      <div 
                        key={j} 
                        className="h-12 rounded-lg shadow-inner"
                        style={{ backgroundColor: color }}
                        title={color}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      
      <footer className="mt-20 text-center text-gray-500 text-sm pb-8">
        Made with ❤️ for designers and artists
      </footer>
    </div>
  )
}