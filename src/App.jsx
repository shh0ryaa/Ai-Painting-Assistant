import { useState, useEffect } from 'react';
import ColorCard from './components/ColorCard';
import PaletteControls from './components/PaletteControls';

function AppLogo({ size = 60 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" className="drop-shadow-lg">
      <circle cx="100" cy="100" r="90" fill="url(#logoGradient)" />
      <path d="M100 30A70 70 0 0 1 170 100L100 100Z" fill="white" opacity="0.9" />
      <circle cx="130" cy="80" r="15" fill="#3B82F6" />
      <circle cx="110" cy="120" r="15" fill="#10B981" />
      <circle cx="70" cy="110" r="15" fill="#F59E0B" />
      <text 
        x="100" 
        y="160" 
        textAnchor="middle" 
        fontSize="40" 
        fontWeight="bold" 
        fill="white"
        fontFamily="Arial, sans-serif"
      >
        AI
      </text>
      <defs>
        <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="50%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#EC4899" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function App() {
  const [colors, setColors] = useState([]);
  const [mode, setMode] = useState('analogic');
  const [loading, setLoading] = useState(false);
  const [savedPalettes, setSavedPalettes] = useState([]);

  const generateRandomHex = () => {
    return Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
  };

  const fetchPalette = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        `https://www.thecolorapi.com/scheme?hex=${generateRandomHex()}&mode=${mode}&count=5`
      );
      const data = await response.json();
      if (data.colors?.length > 0) {
        setColors(data.colors.map(color => color.hex.value));
      }
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const savePalette = () => {
    const newSaved = [...savedPalettes, { 
      colors, 
      date: new Date().toISOString(),
      mode 
    }];
    setSavedPalettes(newSaved);
    localStorage.setItem('savedPalettes', JSON.stringify(newSaved));
  };

  useEffect(() => {
    const saved = localStorage.getItem('savedPalettes');
    if (saved) setSavedPalettes(JSON.parse(saved));
    fetchPalette();
  }, []);

  return (
    <div className="min-h-screen bg-gray-950 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header with Logo Centered Over "Painting" */}
        <header className="mb-10 text-center">
          <div className="relative inline-block">
            <h1 className="text-4xl md:text-5xl font-bold">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400">
                AI <span className="relative">
                  Painting
                  <span className="absolute -top-12 left-1/2 transform -translate-x-1/2">
                    <AppLogo />
                  </span>
                </span> Assistant
              </span>
            </h1>
          </div>
          <p className="text-gray-300 mt-12 text-lg max-w-2xl mx-auto">
            Generate <span className="text-purple-300 font-semibold">beautiful color palettes</span> powered by AI.
            <br />
            Click any color to <span className="text-blue-300 font-semibold">copy</span> its value.
          </p>
        </header>

        <PaletteControls
          mode={mode}
          setMode={setMode}
          fetchPalette={fetchPalette}
          loading={loading}
          savePalette={savePalette}
          setSavedPalettes={setSavedPalettes}
        />

        {/* Color Cards Section */}
        {colors.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-16">
            {colors.map((color, index) => (
              <ColorCard key={index} color={color} index={index} />
            ))}
          </div>
        )}

        {/* Saved Palettes Section */}
        {savedPalettes.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-gray-200 mb-6 text-center">Your Saved Palettes</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {savedPalettes.slice().reverse().map((palette, i) => (
                <div key={i} className="bg-gray-900/80 backdrop-blur-sm rounded-xl p-5 shadow-lg border border-gray-800 hover:shadow-xl transition-all">
                  <div className="flex items-center justify-between mb-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      palette.mode === 'monochrome' ? 'bg-blue-900/50 text-blue-200' :
                      palette.mode === 'analogic' ? 'bg-purple-900/50 text-purple-200' :
                      palette.mode === 'complement' ? 'bg-red-900/50 text-red-200' :
                      palette.mode === 'triad' ? 'bg-green-900/50 text-green-200' :
                      'bg-yellow-900/50 text-yellow-200'
                    }`}>
                      {palette.mode}
                    </span>
                    <span className="text-gray-400 text-sm">
                      {new Date(palette.date).toLocaleString()}
                    </span>
                  </div>
                  <div className="grid grid-cols-6 gap-2 h-12">
                    {palette.colors.map((color, j) => (
                      <div 
                        key={j} 
                        className="rounded-lg shadow-inner hover:scale-105 transition-transform"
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

        <footer className="mt-20 text-center text-gray-500 text-sm pb-8">
          Made with ❤️ for designers and artists
        </footer>
      </div>
    </div>
  );
}