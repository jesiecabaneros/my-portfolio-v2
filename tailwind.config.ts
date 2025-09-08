import tailwindcss_animate from 'tailwindcss-animate';

import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  prefix: '',
  theme: {
    container: {
      // you can configure the container to be centered
      center: true,
      screens: {
        'xl': '1200px',
        '2xl': '1536px',
      },
      padding: {
        DEFAULT: '1rem',
        'xl': '1rem',
        '2xl': '1rem',
      },
    },
    extend: {
      // Add custom container variants
      // maxWidth: {
      //   'container-sm': '640px',
      //   'container-md': '768px',
      //   'container-lg': '1024px',
      //   'container-xl': '1280px',
      //   'container-2xl': '1200px',
      //   'container-3xl': '1400px',
      //   'container-4xl': '1600px',
      // },
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        'neutral-700': '#4F4F4F',
        'neutral-500': '#F6F6F6',
        'Content-Content-Primary-Accent': '#282828',
        'Content-Content-Primary': '#282828',
        'Content-Content-Secondary': '#4F4F4F',
        'Content-Content-Tertiary': '#888888',
        'Border-Primary': '#B0B0B0',
        'background-Secondary': '#F6F6F6',
        'shadow-complex':
          'inset 0 4px 12px 0 rgba(255, 255, 255, 0.3), 0 1px 2px 0 var(--shadow-xs-color), 0 8px 16px 0 rgba(50, 27, 27, 0.12), 0 4px 4px 0 rgba(50, 27, 27, 0.05)',
        'Hover-Bg': '#a80c16',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'sans-serif'],
        serif: ['Source Serif 4', 'serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [tailwindcss_animate],
};

export default config;
