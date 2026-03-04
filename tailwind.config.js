/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                sidebar: '#0D1B2A',
                content: '#F5F7FA',
                card: '#FFFFFF',
                accent: '#00C853',
                'accent-dark': '#00A844',
                'brand-green': '#0A5C2E',
                body: '#4A5568',
                heading: '#0D1B2A',
                border: '#E2E8F0',
                'border-dark': '#CBD5E0',
                muted: '#718096',
                subtle: '#A0AEC0',
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
                mono: ['JetBrains Mono', 'monospace'],
            },
        },
    },
    plugins: [],
}
