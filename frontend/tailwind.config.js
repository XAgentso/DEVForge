/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                blue: {
                    500: '#3b82f6',
                    600: '#2563eb',
                    900: '#1e3a8a',
                },
                gray: {
                    900: '#0a0a0a',
                    800: '#1a1a1a',
                    700: '#262626',
                }
            },
            fontFamily: {
                inter: ['Inter', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
