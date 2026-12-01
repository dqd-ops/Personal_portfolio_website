/** @type {import('tailwindcss').Config} */
export default {
  // 扫描需要生成样式的文件
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // 深色主题基础色
        ink: '#0a0a0a',
        paper: '#ffffff',
        muted: '#a1a1aa',
        line: '#1f1f1f',
      },
      backgroundImage: {
        // 强调色渐变（按钮、标签等）
        'accent-gradient': 'linear-gradient(120deg, #8b5cf6 0%, #ec4899 55%, #f59e0b 100%)',
      },
      fontFamily: {
        sans: ['Inter', '"Noto Sans SC"', 'system-ui', 'sans-serif'],
        serif: ['"Noto Serif SC"', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
