import { useState } from 'react';
import { FiCopy } from 'react-icons/fi';

export default function ColorCard({ color, index }) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(color);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const hexToRgb = hex => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return [r, g, b];
  };

  const [r, g, b] = hexToRgb(color);

  const rgbString = `rgb(${r}, ${g}, ${b})`;
  const hslString = `hsl(${Math.round(
    (Math.atan2(
      Math.sqrt(3) * (g - b),
      2 * r - g - b
    ) * 180) /
      Math.PI
  )}, 85%, 65%)`;

  return (
    <div
      className="h-72 rounded-xl shadow-xl flex items-center justify-center transition-transform hover:scale-105 cursor-pointer"
      style={{ backgroundColor: color }}
      onClick={copyToClipboard}
    >
      <div className="text-center px-4 py-3 bg-white/80 backdrop-blur-md rounded-xl shadow-lg">
        <p className="text-black text-sm font-semibold mb-1">#{index + 1}</p>
        <p className="text-black text-2xl font-bold mb-1">{color}</p>
        <p className="text-black text-sm mb-1">RGB: {rgbString}</p>
        <p className="text-black text-sm mb-2">HSL: {hslString}</p>

        <div className="inline-flex items-center gap-2 px-3 py-1 bg-black text-white text-xs rounded-full">
          <FiCopy />
          {copied ? 'Copied!' : 'Copy'}
        </div>
      </div>
    </div>
  );
}
