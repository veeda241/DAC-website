/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        slate: {
          850: '#151f32',
          900: '#0f172a',
          950: '#020617',
        },
        indigo: {
          450: '#6366f1',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'blob': 'blob 7s infinite',
        'fade-in-up': 'fadeInUp 0.5s ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
        'rotateY': 'rotateY 30s linear infinite',
        'spin-slow': 'spin 20s linear infinite',
        'orbit': 'orbit 10s linear infinite',
        'sphere-float': 'sphereFloat 3s ease-in-out infinite',
        'point-sway': 'pointSway 4s ease-in-out infinite',
        'mascot-hi-3d': 'mascotHi3D 5s ease-in-out infinite',
        'bubble-pop': 'bubblePop 5s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        blob: {
          '0%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
          '100%': { transform: 'translate(0px, 0px) scale(1)' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        rotateY: {
          '0%': { transform: 'rotateY(0deg)' },
          '100%': { transform: 'rotateY(360deg)' },
        },
        orbit: {
          '0%': { transform: 'translateX(-50%) rotate(0deg) translateY(-150px) rotate(0deg)' },
          '100%': { transform: 'translateX(-50%) rotate(360deg) translateY(-150px) rotate(-360deg)' },
        },
        sphereFloat: {
          '0%, 100%': { transform: 'translate(-50%, -50%) translateY(0px)' },
          '50%': { transform: 'translate(-50%, -50%) translateY(-10px)' },
        },
        pointSway: {
          '0%, 100%': { transform: 'rotate(0deg) translateY(0)' },
          '25%': { transform: 'rotate(2deg) translateY(-5px)' },
          '75%': { transform: 'rotate(-2deg) translateY(5px)' },
        },
        mascotHi3D: {
          '0%, 100%': { transform: 'perspective(1000px) rotateY(0deg) rotateX(0deg) scale(1)' },
          '25%': { transform: 'perspective(1000px) rotateY(15deg) rotateX(5deg) scale(1.05)' },
          '50%': { transform: 'perspective(1000px) rotateY(-15deg) rotateX(-5deg) scale(1.1)' },
          '75%': { transform: 'perspective(1000px) rotateY(15deg) rotateX(5deg) scale(1.05)' },
        },
        bubblePop: {
          '0%, 100%': { transform: 'scale(0) translateY(10px) translateX(-50%)', opacity: '0' },
          '20%, 80%': { transform: 'scale(1) translateY(0) translateX(-50%)', opacity: '1' },
        }
      }
    },
  },
  plugins: [],
};
