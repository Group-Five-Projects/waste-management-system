/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    tailwindcss: {}, // Changed from '@tailwindcss/postcss' to 'tailwindcss'
    autoprefixer: {},
  },
};

export default config;