export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        atelier: {
          ink: '#101820',
          gold: '#c49b3a',
          rose: '#c86b7d',
          sage: '#6f8f72',
          paper: '#f6f1ea'
        }
      },
      boxShadow: {
        soft: '0 20px 60px rgba(16, 24, 32, 0.12)'
      }
    }
  },
  plugins: []
};
