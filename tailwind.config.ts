import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        cream: '#fbf4ea',
        linen: '#f3e4d2',
        mocha: '#8a6046',
        espresso: '#3f2a20',
        blush: '#d9a48f',
        candle: '#fff3d8'
      },
      fontFamily: {
        display: ['Georgia', 'serif'],
        body: ['Inter', 'ui-sans-serif', 'system-ui']
      },
      boxShadow: {
        cozy: '0 18px 50px rgba(92, 58, 36, 0.16)',
        soft: '0 10px 30px rgba(92, 58, 36, 0.10)'
      }
    }
  },
  plugins: []
};
export default config;
