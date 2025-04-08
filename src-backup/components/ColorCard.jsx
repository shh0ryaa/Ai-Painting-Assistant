import { useState } from 'react'

export default function ColorCard({ color, index }) {
  const [copied, setCopied] = useState(false)

  const copyToClipboard = () => {
    navigator.clipboard.writeText(color)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  // Calculate text color based on background brightness (fixed version)
  const getTextColor = (hexColor) => {
    // Remove # if present
    const hex = hexColor.replace('#', '')
    
    // Convert to RGB
    const r = parseInt(hex.substring(0, 2), 16)
    const g = parseInt(hex.substring(2, 4), 16)
    const b = parseInt(hex.substring(4, 6), 16)
    
    // Calculate brightness (perceived luminance)
    const brightness = (r * 299 + g * 587 + b * 114) / 1000
    
    // Return text color class based on brightness
    return brightness > 125 ? 'text-gray-900' : 'text-white'
  }

  const textColor = getTextColor(color)

  return (
    <div 
      className={`h-64 rounded-xl shadow-2xl flex flex-col justify-between p-5 cursor-pointer transition-all hover:scale-[1.02] hover:shadow-lg ${textColor}`}
      style={{ backgroundColor: color }}
      onClick={copyToClipboard}
    >
      <div className="flex justify-between items-start">
        <span className="font-bold text-lg">#{index + 1}</span>
        <span className="bg-black/20 px-3 py-1 rounded-full text-sm font-medium">
          {copied ? 'Copied!' : 'Click to copy'}
        </span>
      </div>
      <div>
        <p className="font-mono font-bold text-lg mb-1">{color}</p>
        <div className="flex gap-2">
          <span className="bg-white/20 px-2 py-1 rounded text-xs">HEX</span>
          <span className="bg-white/20 px-2 py-1 rounded text-xs">RGB</span>
          <span className="bg-white/20 px-2 py-1 rounded text-xs">HSL</span>
        </div>
      </div>
    </div>
  )
}