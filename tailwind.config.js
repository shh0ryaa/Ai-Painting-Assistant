export default {
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    theme: { extend: {} },
    plugins: [],
  };
  module.exports = {
    theme: {
      extend: {
        backgroundImage: {
          'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        },
        boxShadow: {
          'soft': '0 6px 12px -2px rgba(0, 0, 0, 0.1)',
          'glow': '0 0 15px rgba(124, 58, 237, 0.3)'
        }
      }
    }
  }